import fs from "fs";
import path from "path";

const must = [
  "package.json", "tsconfig.json", "postcss.config.mjs", "tailwind.config.ts", "next.config.ts",
  "src/app/globals.css",
  "src/app/[locale]/layout.tsx", "src/app/[locale]/page.tsx",
  "src/app/[locale]/projects/page.tsx", "src/app/[locale]/projects/[slug]/page.tsx",
  "src/app/[locale]/about/page.tsx", "src/app/[locale]/contact/page.tsx",
  "src/lib/i18n.ts", "src/lib/site.ts", "src/lib/motion.ts", "src/lib/projects.ts",
  "src/messages/en.ts", "src/messages/fa.ts",
  ...["Reveal", "SectionHead", "Media", "Header", "MotionToggle", "Footer", "WhatsAppButton", "Aura", "HudClock",
    "ParticleCanvas", "Hero", "ProjectCard", "ProjectGrid", "AtmosphereLab", "Gallery", "CountUp", "ContactForm", "Process"]
    .map((n) => `src/components/${n}.tsx`),
];

let bad = 0;
const log = (ok, msg) => { console.log(`${ok ? "✅" : "❌"} ${msg}`); if (!ok) bad++; };

console.log("— فایل‌های لازم —");
for (const f of must) log(fs.existsSync(f), f);

console.log("\n— محتوا —");
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "");
log(read("src/app/globals.css").includes("@tailwind base"), "globals.css دستورهای @tailwind را دارد");
log(read("src/app/[locale]/layout.tsx").includes('"../globals.css"'), "layout.tsx فایل globals.css را import می‌کند");
log(read("tailwind.config.ts").includes("./src/**/*.{ts,tsx}"), "tailwind.config.ts مسیر content درست دارد");
log(read("postcss.config.mjs").includes("tailwindcss"), "postcss.config.mjs فعال است");
const pkg = JSON.parse(read("package.json") || "{}");
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
for (const d of ["next", "react", "react-dom", "tailwindcss", "postcss", "autoprefixer", "typescript"]) log(!!deps[d], `package.json: ${d} ${deps[d] ?? ""}`);
log(fs.existsSync("node_modules/next"), "node_modules نصب شده (npm install)");
log(fs.existsSync("node_modules/tailwindcss"), "tailwindcss نصب شده");

console.log("\n— پوشه‌های اشتباه (نباید باشند) —");
for (const w of ["app", "src/locale", "src/app/locale", "pages"]) log(!fs.existsSync(w), `پوشه‌ی ${w} وجود ندارد`);

console.log("\n— ساختار src —");
const walk = (d, p = "") => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  console.log(p + (e.isDirectory() ? "📁 " : "   ") + e.name);
  if (e.isDirectory()) walk(path.join(d, e.name), p + "  ");
});
walk("src");

console.log(bad ? `\n⚠️ ${bad} مشکل پیدا شد` : "\n✅ ساختار سالم است");