"use client";

import { useEffect, useState } from "react";
import { FormType, MenuType } from "../interfaces";

const initialForm: FormType = {
	id: "",
	name: "",
	parentName: "",
	depth: 0,
};

export default function MenuForm({
	menu,
	onSave,
	onUpdate,
	onCancel,
	onDelete,
}: {
	menu: MenuType;
	onSave: (data: FormType) => void;
	onUpdate: (data: FormType) => void;
	onCancel: (canceled: boolean) => void;
	onDelete: (id: string) => void;
}) {
	const [form, setForm] = useState<FormType>({ ...menu, depth: 0 });

	useEffect(() => {
		setForm(menu);
	}, [menu]);

	if (form.id === "") return <></>;
	else
		return (
			<form className="space-y-4 w-full">
				<div>
					<label className="block text-xs font-medium text-gray-500">
						Menu ID
					</label>
					<input
						value={form.id}
						disabled
						className="mt-1 w-full rounded-2xl px-3 py-2 bg-gray-100 text-gray-500 text-base"
					/>
				</div>

				<div>
					<label className="block text-xs font-medium text-gray-500">
						Depth
					</label>
					<input
						defaultValue={form?.depth?.toString()}
						disabled
						className="mt-1 rounded-2xl px-3 py-2 bg-gray-100 text-gray-500 text-base"
					/>
				</div>

				<div>
					<label className="block text-xs font-medium">Parent Data</label>
					<input
						defaultValue={form?.parentName || ""}
						disabled
						className="mt-1 rounded-2xl px-3 py-2 bg-gray-100 text-gray-500 text-base"
					/>
				</div>

				<div>
					<label className="block text-xs font-medium">Name</label>
					<input
						value={form.name}
						autoFocus
						onChange={(e) => setForm({ ...form, name: e.target.value })}
						className="mt-1 rounded-2xl px-3 py-2 border text-md text-gray-500 text-base"
					/>
				</div>

				<div className="flex gap-2">
					<button
						onClick={(e) => {
							e.preventDefault();
							form.id.includes("new") ? onSave(form) : onUpdate(form);
						}}
						className="bg-blue-600 text-white px-4 py-2 rounded-2xl hover:bg-blue-700"
					>
						{form.id.includes("new") ? `Save` : `Update`}
					</button>

					<button
						onClick={(e) => {
							e.preventDefault();
							setForm(initialForm);
							onCancel(true);
						}}
						className="bg-gray-600 text-white px-4 py-2 rounded-2xl hover:bg-gray-700"
					>
						Cancel
					</button>

					<button
						onClick={(e) => {
							e.preventDefault();
							onDelete(form.id);
						}}
						className="bg-red-600 text-white px-4 py-2 rounded-2xl hover:bg-red-700"
					>
						Delete
					</button>
				</div>
			</form>
		);
}
