// "use client";
// import Link from "next/link";
// import type { Dict, Locale } from "@/lib/i18n";
// import type { Project } from "@/lib/projects";
// import Media from "./Media";
// import Reveal from "./Reveal";

// export default function ProjectCard({ p, locale, d }: { p: Project; locale: Locale; d: Dict }) {
//   const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
//     const r = e.currentTarget.getBoundingClientRect();
//     e.currentTarget.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
//     e.currentTarget.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
//   };
//   return (
//     <Reveal wipe>
//       <Link href={`/${locale}/projects/${p.slug}`} onPointerMove={move} data-noaura
//         className="pcard relative block aspect-[4/3] overflow-hidden border border-line">
//         <div className="zoom absolute inset-0"><Media src={p.cover} gradient={p.gradient} alt={p.title[locale]} /></div>
//         <span className="glare" />
//         <span className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3.5 pt-11">
//           {p.title[locale]}<small className="block text-xs text-mut">{d.filters[p.category]}</small>
//         </span>
//       </Link>
//     </Reveal>
//   );
// }




"use client";

import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import Media from "./Media";
import Reveal from "./Reveal";

// const layouts = [
//   "md:col-span-8 md:row-span-[14]",
//   "md:col-span-4 md:row-span-[18]",
//   "md:col-span-5 md:row-span-[11]",
//   "md:col-span-7 md:row-span-[11]",
//   "md:col-span-6 md:row-span-[11]",
//   "md:col-span-6 md:row-span-[11]",
//   "md:col-span-4 md:row-span-[9]",
//   "md:col-span-8 md:row-span-[12]",
//   "md:col-span-8 md:row-span-[12]",
//   "md:col-span-4 md:row-span-[9]",
//   "md:col-span-5 md:row-span-[11]",
//   "md:col-span-12 md:row-span-[16]",
//   "md:col-span-6 md:row-span-[11]",
//   "md:col-span-6 md:row-span-[11]",
//   "md:col-span-12 md:row-span-[26]",
// ];

const layouts = [
  "md:col-span-8 md:row-span-[14]",  // 01
  "md:col-span-4 md:row-span-[18]",  // 02
  "md:col-span-5 md:row-span-[11]",  // 03
  "md:col-span-7 md:row-span-[11]",  // 04
  "md:col-span-6 md:row-span-[11]",  // 05
  "md:col-span-6 md:row-span-[11]",  // 06
  "md:col-span-4 md:row-span-[9]",   // 07
  "md:col-span-8 md:row-span-[12]",  // 08
  "md:col-span-8 md:row-span-[12]",  // 09
  "md:col-span-4 md:row-span-[9]",   // 10
  "md:col-span-5 md:row-span-[11]",  // 11
  "md:col-span-12 md:row-span-[16]", // 12
  "md:col-span-7 md:row-span-[11]",  // 13
  "md:col-span-6 md:row-span-[11]",  // 14
  "md:col-span-6 md:row-span-[11]",  // 15
];

export default function ProjectCard({
  p,
  locale,
  d,
  index,
}: {
  p: Project;
  locale: Locale;
  d: Dict;
  index: number;
}) {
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
    <Reveal wipe className={`project-item ${layouts[index] || "md:col-span-6 md:row-span-[11]"}`}>
      <Link
        href={`/${locale}/projects/${p.slug}`}
        onPointerMove={move}
        data-noaura
        className="pcard relative block h-full w-full overflow-hidden border border-line"
      >
        <div className="zoom absolute inset-0">
          <Media
            src={p.cover}
            gradient={p.gradient}
            alt={p.title[locale]}
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>

        <span className="glare" />

        <span className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-ink/90 to-transparent px-4 pb-3.5 pt-11">
          {p.title[locale]}
        </span>
      </Link>
    </Reveal>
  );
}
