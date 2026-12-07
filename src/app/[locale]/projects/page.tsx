import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectGrid from "@/components/ProjectGrid";
import { dicts, isLocale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? { title: dicts[locale].projectsTitle } : {};
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const d = dicts[locale];
  const isEnglish = locale === "en";

  return (
    <div className="min-h-screen px-[5vw] pb-24 pt-28">
      <div className="mb-16 border-b border-line pb-10">
        <p className="mb-5 font-mono text-[10px] tracking-[0.3em] text-glow">
          SYS.01 // PROJECT ARCHIVE
        </p>

        <h1 className="hero-h1" dir={isEnglish ? "ltr" : "rtl"}>
          <span>{isEnglish ? "SELECTED" : "پروژه‌های"}</span>
          <span className="ol">{isEnglish ? "WORKS" : "منتخب"}</span>
        </h1>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-5">
          <p
            className="max-w-xl text-sm leading-7 text-mut"
            dir={isEnglish ? "ltr" : "rtl"}
          >
            {isEnglish
              ? "A collection of architectural concepts, spaces and visual explorations."
              : "مجموعه‌ای از پروژه‌های معماری، فضاها و تجربه‌های بصری."}
          </p>

          <span className="font-mono text-xs tracking-widest text-glow">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>
      </div>

      <ProjectGrid projects={projects} locale={locale} d={d} />
    </div>
  );
}