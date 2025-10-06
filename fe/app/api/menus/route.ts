import { NextResponse } from "next/server";

const NEST_API = "http://localhost:3001/menus";

export async function GET() {
	const res = await fetch(NEST_API, { cache: "no-store" });
	return NextResponse.json(await res.json());
}

export async function POST(body: {}) {
	const res = await fetch(NEST_API, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	});
	return NextResponse.json(await res.json());
}
