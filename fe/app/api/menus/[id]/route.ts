import { NextResponse } from "next/server";
import { FormType } from "../../../menus/interfaces";

const NEST_API = "http://localhost:3001/menus";

export async function PATCH(data: FormType) {
	// const body = await req.json();
	const res = await fetch(`${NEST_API}/${data.id}`, {
		method: "PATCH",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(data),
	});
	return NextResponse.json(await res.json());
}

export async function DELETE(id: string) {
	const res = await fetch(`${NEST_API}/${id}`, { method: "DELETE" });
	return NextResponse.json(await res.json());
}
