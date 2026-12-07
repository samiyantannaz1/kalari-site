import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";

const skip = new Set(["node_modules", ".next", ".git"]);
const ok = /\.(ts|tsx|css|json|mjs)$/;
const out = [];
const add = (p) => out.push(`\n===== ${p} =====\n` + fs.readFileSync(p, "utf8"));

const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (ok.test(e.name)) add(p);
  }
};

["package.json", "tsconfig.json", "tailwind.config.ts", "next.config.ts", "postcss.config.mjs"].forEach((f) => fs.existsSync(f) && add(f));
walk("src");

out.push("\n===== TSC (خطاهای تایپ‌اسکریپت) =====\n");
const r = spawnSync("npx", ["tsc", "--noEmit"], { shell: true, encoding: "utf8" });
out.push(((r.stdout || "") + (r.stderr || "")) || "بدون خطا");

out.push("\n===== PUBLIC (فایل‌ها و حجم) =====\n");
const pub = (d) => {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) pub(p);
    else out.push(`${p}  ${(fs.statSync(p).size / 1048576).toFixed(2)} MB`);
  }
};
pub("public");

fs.writeFileSync("project-dump.txt", out.join("\n"), "utf8");
console.log("ساخته شد: project-dump.txt");
