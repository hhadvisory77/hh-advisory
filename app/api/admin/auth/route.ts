import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const PASSWORD = process.env.ADMIN_PASSWORD ?? "hhadmin2024";
const COOKIE = "hh_admin";

export async function GET() {
  const store = await cookies();
  const ok = store.get(COOKIE)?.value === "1";
  return NextResponse.json({ ok });
}

export async function POST(req: Request) {
  const { password } = await req.json();
  if (password !== PASSWORD) {
    return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
  }
  const store = await cookies();
  store.set(COOKIE, "1", { httpOnly: true, path: "/", maxAge: 60 * 60 * 8 });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const store = await cookies();
  store.delete(COOKIE);
  return NextResponse.json({ ok: true });
}
