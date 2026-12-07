import fs from "fs";
import path from "path";

const re = /from\s+(["'])(?:\.{1,2}\/)+(?:components\/)?(lib|messages)\/([\w-]+)\1/g;
let changed = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(e.name)) {
      const src = fs.readFileSync(p, "utf8");
      const out = src.replace(re, (_, q, d, f) => `from ${q}@/${d}/${f}${q}`);
      if (out !== src) { fs.writeFileSync(p, out, "utf8"); console.log("✏️  اصلاح شد:", p); changed++; }
    }
  }
};
walk("src");
console.log(changed ? `\n${changed} فایل اصلاح شد` : "\nچیزی برای اصلاح نبود");