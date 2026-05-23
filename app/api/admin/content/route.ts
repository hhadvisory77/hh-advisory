import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getContent, saveContent } from "@/app/lib/content";

async function isAuthed() {
  const store = await cookies();
  return store.get("hh_admin")?.value === "1";
}

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(getContent());
}

export async function PUT(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  saveContent(body);
  return NextResponse.json({ ok: true });
}
