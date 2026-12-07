

import type { Dict, Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({
  projects,
  locale,
  d,
}: {
  projects: Project[];
  locale: Locale;
  d: Dict;
}) {
  return (
    <div className="project-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
      {projects.map((p, index) => (
        <ProjectCard
          key={p.slug}
          p={p}
          locale={locale}
          d={d}
          index={index}
        />
      ))}
    </div>
  );
}
