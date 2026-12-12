import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const entry = "★☆☆☆☆ Lived rent-free in his cupboard for months, then at 2:04 a.m. he evicted me into boiling water to dodge a deadline — worst landlord alive, and he ate the tenant.";

if (entry.length < 1 || entry.length > 199) {
  throw new Error("entry must be 1-199 characters");
}
if (entry.includes(String.fromCharCode(10)) || entry.includes(String.fromCharCode(13))) {
  throw new Error("entry must be a single line");
}

function safeDir(value: string | undefined, fallback: string): string {
  if (value && path.isAbsolute(value)) {
    return path.resolve(value);
  }
  return path.resolve(fallback);
}

const botDir = safeDir(process.env.MAKEFUN_BOT_DIR, process.cwd());
const outputDir = safeDir(process.env.MAKEFUN_OUTPUT_DIR, botDir);

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry + String.fromCharCode(10), "utf8");
