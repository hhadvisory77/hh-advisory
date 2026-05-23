import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { getUploadDir } from "@/app/lib/content";

async function isAuthed() {
  const store = await cookies();
  return store.get("hh_admin")?.value === "1";
}

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const dir = getUploadDir();
  const files = fs.readdirSync(dir)
    .filter(f => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(f))
    .map(name => ({
      name,
      url: `/uploads/${name}`,
      size: fs.statSync(path.join(dir, name)).size,
      mtime: fs.statSync(path.join(dir, name)).mtimeMs,
    }))
    .sort((a, b) => b.mtime - a.mtime);

  return NextResponse.json(files);
}

export async function DELETE(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name } = await req.json();
  if (!name || name.includes("..") || name.includes("/")) {
    return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
  }

  const filepath = path.join(getUploadDir(), name);
  if (fs.existsSync(filepath)) fs.unlinkSync(filepath);

  return NextResponse.json({ ok: true });
}
