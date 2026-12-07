// import type { Locale } from "./i18n";

// export type Category = "brick" | "modern" | "villa" | "interior";
// type L = Record<Locale, string>;

// export interface Project {
//   slug: string;
//   category: Category;
//   gradient: string; // تا وقتی عکس نگذاشته‌اید
//   title: L;
//   idea: L;
//   role: L;
//   cover?: string; // مثلاً "/images/brick-house/cover.webp"
//   renders: string[];
//   video?: string; // مثلاً "/videos/brick-house.mp4"
// }

// const idea: L = { fa: "توضیح کوتاه درباره‌ی ایده‌ی طرح اینجا قرار می‌گیرد.", en: "A short note about the design idea goes here." };
// const role: L = { fa: "طراحی، مدل‌سازی، نورپردازی و رندر", en: "Design, modeling, lighting and rendering" };

// export const projects: Project[] = [
//   { slug: "brick-house", category: "brick", gradient: "linear-gradient(160deg,#3a4f8a,#0b1530)", title: { fa: "خانه‌ی آجری", en: "Brick House" }, idea, role, renders: [] },
//   { slug: "modern-facade", category: "modern", gradient: "linear-gradient(200deg,#2a4a9a,#09122b)", title: { fa: "نمای مدرن", en: "Modern Facade" }, idea, role, renders: [] },
//   { slug: "hill-villa", category: "villa", gradient: "linear-gradient(130deg,#18346f,#050a18)", title: { fa: "ویلای تپه", en: "Hill Villa" }, idea, role, renders: [] },
//   { slug: "living-room", category: "interior", gradient: "linear-gradient(170deg,#304c88,#0a1532)", title: { fa: "نشیمن", en: "Living Room" }, idea, role, renders: [] },
//   { slug: "brick-tower", category: "brick", gradient: "linear-gradient(210deg,#223f85,#060c1e)", title: { fa: "برج آجری", en: "Brick Tower" }, idea, role, renders: [] },
//   { slug: "garden-villa", category: "villa", gradient: "linear-gradient(150deg,#2c5099,#0a1530)", title: { fa: "ویلای باغ", en: "Garden Villa" }, idea, role, renders: [] },
// ];



import type { Locale } from "./i18n";

type L = Record<Locale, string>;

export interface Project {
  slug: string;
  gradient: string;
  title: L;
  idea: L;
  role: L;
  cover: string;
  renders: string[];
  video?: string;
}

const idea: L = {
  fa: "توضیحات این پروژه به‌زودی اضافه می‌شود.",
  en: "Project description coming soon.",
};

const role: L = {
  fa: "طراحی معماری و تجسم سه‌بعدی",
  en: "Architectural design and 3D visualization",
};

const projectData = [
  ["project-01", "پروژه ۰۱", "Project 01"],
  ["project-02", "پروژه ۰۲", "Project 02"],
  ["project-03", "پروژه ۰۳", "Project 03"],
  ["project-04", "پروژه ۰۴", "Project 04"],
  ["project-05", "پروژه ۰۵", "Project 05"],
  ["project-06", "پروژه ۰۶", "Project 06"],
  ["project-07", "پروژه ۰۷", "Project 07"],
  ["project-08", "پروژه ۰۸", "Project 08"],
  ["project-09", "پروژه ۰۹", "Project 09"],
  ["project-10", "پروژه ۱۰", "Project 10"],
  ["project-11", "پروژه ۱۱", "Project 11"],
  ["project-12", "پروژه ۱۲", "Project 12"],
  ["project-13", "پروژه ۱۳", "Project 13"],
  ["project-14", "پروژه ۱۴", "Project 14"],
  ["project-15", "پروژه ۱۵", "Project 15"],
] as const;

export const projects: Project[] = projectData.map(
  ([slug, faTitle, enTitle]) => ({
    slug,
    title: { fa: faTitle, en: enTitle },
    idea,
    role,
    cover: `/images/projects/${slug}.webp`,
    gradient: "linear-gradient(160deg,#3a4f8a,#0b1530)",
    renders: [],
  })
);
