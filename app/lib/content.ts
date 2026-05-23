import fs from "fs";
import path from "path";

const CONTENT_PATH = path.join(process.cwd(), "app/data/content.json");

export function getContent() {
  const raw = fs.readFileSync(CONTENT_PATH, "utf-8");
  return JSON.parse(raw);
}

export function saveContent(content: unknown) {
  fs.writeFileSync(CONTENT_PATH, JSON.stringify(content, null, 2), "utf-8");
}

export function getUploadDir() {
  const dir = path.join(process.cwd(), "public/uploads");
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}
