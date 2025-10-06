"use client";

import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import MenuTree from "./components/MenuTree";
import MenuForm from "./components/MenuForm";
import { v4 as uuidv4 } from "uuid";

import { FormType, MenuType } from "./interfaces";
import { GET, POST } from "../api/menus/route";
import { DELETE, PATCH } from "../api/menus/[id]/route";

const initialMenu: FormType = {
	id: "",
	parentId: "",
	name: "",
};

export default function MenusPage() {
	const [selected, setSelected] = useState<FormType>(initialMenu);
	const [expandAllKey, setExpandAllKey] = useState(0);
	const [collapseAllKey, setCollapseAllKey] = useState(0);

	const [menus, setMenus] = useState<MenuType[]>([]);

	const fetchMenus = async () => {
		try {
			const response = await GET();
			if (!response.ok) {
				throw new Error("Failed to fetch menus");
			}
			const menus: MenuType[] = await response.json();
			setMenus(menus);
		} catch (error) {
			console.error("Error fetching menus:", error);
		}
	};

	const createMenu = async (data: MenuType) => {
		if (data.name.trim() === "" || data.name === "New Menu") {
			alert("Please enter a valid menu name");
			return;
		}
		try {
			const response = await POST(data);
			if (!response.ok) {
				throw new Error("Failed to create menu");
			}
		} catch (error) {
			console.error("Error creating menu:", error);
		} finally {
			fetchMenus();
			setSelected(initialMenu);
		}
	};

	const updateMenu = async (data: MenuType) => {
		if (data.name.trim() === "" || data.name === "New Menu") {
			alert("Please enter a valid menu name");
			return;
		}
		try {
			const response = await PATCH(data);
			if (!response.ok) {
				throw new Error("Failed to create menu");
			}
		} catch (error) {
			console.error("Error creating menu:", error);
		} finally {
			fetchMenus();
			setSelected(initialMenu);
		}
	};

	const deleteMenu = async (id: string) => {
		alert("Are you sure to delete this menu and all of this sub menus?");
		try {
			const response = await DELETE(id);
			if (!response.ok) {
				throw new Error("Failed to create menu");
			}
		} catch (error) {
			console.error("Error creating menu:", error);
		} finally {
			fetchMenus();
			setSelected(initialMenu);
		}
	};

	useEffect(() => {
		fetchMenus();
	}, []);

	// Helper to add a child
	const addChild = (parent: MenuType) => {
		if (menus?.length > 0 && selected.name == "New Menu") {
			alert("Please save current menu before adding new one");
			return;
		} else {
			const newId = uuidv4();
			const newNode: FormType = {
				id: "new" + newId,
				parentId: parent.id,
				parentName: parent.name,
				depth: (selected?.depth || 0) + 1,
				name: "New Menu",
				children: [],
			};

			const addRecursive = (nodes: MenuType[]): MenuType[] =>
				nodes.map((n) => {
					if (n.id === parent.id) {
						return { ...n, children: [newNode, ...(n.children || [])] };
					} else if (n.children) {
						return { ...n, children: addRecursive(n.children) };
					}
					return n;
				});

			setMenus((prev) => addRecursive(prev));
			setSelected(newNode);
		}
	};

	return (
		<div className="flex min-h-screen bg-gray-50">
			<div className="hidden lg:block h-screen">
				<Sidebar />
			</div>

			<div className="flex-1 flex flex-col bg-white p-8">
				{/* Breadcrumb */}
				<div className="p-4 text-sm text-gray-500 flex items-center gap-2">
					<span className="text-gray-400">📂</span>
					<span>/</span>
					<span>Menus</span>
				</div>

				<div className="w-full h-[84px] flex items-center opacity-100">
					<img
						src="/icon-menus.png"
						alt="icon"
						className="mr-2"
						width={"52px"}
					/>
					<h4 className="font-extrabold text-[32px] tracking-[-0.04em] text-blue-gray-900 align-middle">
						Menus
					</h4>
				</div>

				{/* Desktop */}
				<div className="hidden lg:flex flex-col overflow-hidden">
					<div className="flex">
						<div className="flex-1 flex-grow">
							<select
								name="menu"
								className="w-[300px] rounded-2xl text-sm py-3.5 px-4 my-4 bg-gray-100"
							>
								<option>{menus[0]?.name}</option>
							</select>
						</div>
						<div className="flex-1 flex-grow"></div>
					</div>

					{/* Tree */}
					<div className="flex">
						<div className="flex-col flex-1 flex-grow mr-[7rem]">
							<div className="flex">
								<button
									onClick={() => setExpandAllKey((k) => k + 1)}
									className="px-3 py-1 border border-grey-300 text-gray-600 font-bold rounded-2xl text-sm hover:bg-gray-800 py-2 px-8 rounded-[48px] hover:text-white mr-4"
								>
									Expand All
								</button>
								<button
									onClick={() => setCollapseAllKey((k) => k + 1)}
									className="px-3 py-1 border border-grey-300 text-gray-600 font-bold rounded-2xl text-sm hover:bg-gray-800 py-2 px-6 rounded-[48px] hover:text-white"
								>
									Collapse All
								</button>
							</div>
							<MenuTree
								data={menus}
								onSelect={(menu) => {
									setSelected(menu);
								}}
								expandAllTrigger={expandAllKey}
								collapseAllTrigger={collapseAllKey}
								onAddChild={addChild}
							/>
						</div>

						{/* Form */}
						<div className="flex flex-1 flex-grow py-0 mx-6 overflow-y-auto">
							<MenuForm
								menu={selected}
								onSave={createMenu}
								onUpdate={updateMenu}
								onDelete={deleteMenu}
								onCancel={(canceled) => {
									if (canceled) {
										fetchMenus();
										setSelected(initialMenu);
									}
								}}
							/>
						</div>
					</div>
				</div>

				{/* Mobile */}
				<div className="lg:hidden flex-1 overflow-y-auto">
					{selected?.id !== "" ? (
						<div>
							<div className="p-4 border-b flex items-center gap-4">
								<select className="border rounded px-3 py-1 text-sm w-full">
									<option>system management</option>
								</select>
								<button
									onClick={() => setExpandAllKey((k) => k + 1)}
									className="px-3 py-1 bg-gray-200 rounded text-sm hover:bg-gray-300"
								>
									Expand All
								</button>
								<button
									onClick={() => setCollapseAllKey((k) => k + 1)}
									className="px-3 py-1 bg-gray-200 rounded text-sm hover:bg-gray-300"
								>
									Collapse All
								</button>
							</div>
							<MenuTree
								data={menus}
								onSelect={(menu) => {
									setSelected(menu);
								}}
								expandAllTrigger={expandAllKey}
								collapseAllTrigger={collapseAllKey}
								onAddChild={addChild}
							/>
						</div>
					) : (
						<div>
							<div className="flex items-center gap-2 p-4 border-b">
								<button
									onClick={() => {
										setSelected(initialMenu);
									}}
									className="text-blue-600 hover:underline"
								>
									← Back
								</button>
								<span className="text-sm text-gray-500">Menu Detail</span>
							</div>
							<div className="p-4">
								<MenuForm
									menu={selected}
									onSave={createMenu}
									onUpdate={updateMenu}
									onDelete={deleteMenu}
									onCancel={(canceled) => {
										if (canceled) {
											fetchMenus();
											setSelected(initialMenu);
										}
									}}
								/>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
