
"use client";

import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import Media from "./Media";
import Reveal from "./Reveal";

const layouts = [
  "md:col-span-8 md:row-span-[14]",
  "md:col-span-4 md:row-span-[18]",
  "md:col-span-5 md:row-span-[11]",
  "md:col-span-7 md:row-span-[11]",
];

export default function FeaturedProjects({
  projects,
  locale,
  d,
}: {
  projects: Project[];
  locale: Locale;
  d: Dict;
}) {
  const featured = projects.slice(0, 4);

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();

    e.currentTarget.style.setProperty(
      "--gx",
      `${((e.clientX - r.left) / r.width) * 100}%`
    );

    e.currentTarget.style.setProperty(
      "--gy",
      `${((e.clientY - r.top) / r.height) * 100}%`
    );
  };

  return (
    <div className="project-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
      {featured.map((project, index) => (
        <Reveal
          key={project.slug}
          wipe
          className={`project-item ${layouts[index]}`}
        >
          <Link
            href={`/${locale}/projects/${project.slug}`}
            onPointerMove={move}
            data-noaura
            className="pcard relative block h-full w-full overflow-hidden border border-line"
          >
            <div className="zoom absolute inset-0">
              <Media
                src={project.cover}
                gradient={project.gradient}
                alt={project.title[locale]}
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>

            <span className="glare" />

            <span className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3.5 pt-11">
              {project.title[locale]}
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
