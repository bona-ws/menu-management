"use client";
import { useState } from "react";

export default function Sidebar() {
	const [isCollapsed, setIsCollapsed] = useState(false);

	return (
		<aside
			className={`bg-gray-900 text-gray-100 h-full flex flex-col w-64 ${
				isCollapsed ? "w-16" : "w-64"
			} transition-width duration-300 overflow-hidden`}
		>
			<div
				className={`h-16 flex items-center justify-between px-5 border-b border-gray-700`}
			>
				{!isCollapsed && (
					<img
						src="/logo.svg"
						alt="logo"
						className={isCollapsed ? "hidden" : "transition-width duration-300"}
					/>
				)}
				<img
					src="/icon-collapse.png"
					alt="icon-collapse"
					className={`cursor-pointer transition-width duration-300 ${
						isCollapsed ? "rotate-180" : "rotate-0"
					}`}
					onClick={() => {
						setIsCollapsed(!isCollapsed);
					}}
				/>
			</div>

			<nav className="flex-1 overflow-y-auto">
				<ul
					className={
						"space-y-2 m-4 rounded-[1rem] justify-center bg-gray-800" +
						isCollapsed
							? ""
							: "p-4"
					}
				>
					<li
						className={
							"flex items-center gap-1 block rounded-2xl px-3 py-2 hover:bg-gray-700 cursor-pointer" +
							(isCollapsed ? " justify-center" : "")
						}
						title="Systems"
					>
						<img src="/icon-submenu.svg" alt="icon-submenu" />
						<a className={isCollapsed ? "hidden" : ""}>Systems</a>
					</li>
					<li
						className={
							"flex items-center gap-1 block rounded-2xl px-3 py-2 hover:bg-gray-700 cursor-pointer" +
							(isCollapsed ? " justify-center" : "")
						}
						title="System Code"
					>
						<img src="/icon-submenu.svg" alt="icon-submenu" />
						<a className={isCollapsed ? "hidden" : ""}>System Code</a>
					</li>
					<li
						className={
							"flex items-center gap-1 block rounded-2xl px-3 py-2 hover:bg-gray-700 cursor-pointer" +
							(isCollapsed ? " justify-center" : "")
						}
						title="Properties"
					>
						<img src="/icon-submenu.svg" alt="icon-submenu" />
						<a className={isCollapsed ? "hidden" : ""}>Properties</a>
					</li>
					<li
						className={
							"flex items-center gap-1 block rounded-2xl px-3 py-2 hover:bg-gray-700 cursor-pointer bg-lime-400" +
							(isCollapsed ? " justify-center" : "")
						}
						title="Menus"
					>
						<img src="/icon-submenu.svg" alt="icon-submenu" />
						<a className={isCollapsed ? "hidden" : ""}>Menus</a>
					</li>
					<li
						className={
							"flex items-center gap-1 block rounded-2xl px-3 py-2 hover:bg-gray-700 cursor-pointer" +
							(isCollapsed ? " justify-center" : "")
						}
						title="API List"
					>
						<img src="/icon-submenu.svg" alt="icon-submenu" />
						<a className={isCollapsed ? "hidden" : ""}>API List</a>
					</li>
				</ul>
			</nav>
		</aside>
	);
}
