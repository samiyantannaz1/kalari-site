


// import Link from "next/link";
// import { notFound } from "next/navigation";
// import AtmosphereLab from "@/components/AtmosphereLab";
// import Hero from "@/components/Hero";
// import Process from "@/components/Process";
// import ProjectGrid from "@/components/ProjectGrid";
// import SectionHead from "@/components/SectionHead";
// import { dicts, isLocale } from "@/lib/i18n";
// import { projects } from "@/lib/projects";
// import ContactCta from "../../components/ContactCta"

// export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
//   const { locale } = await params;
//   if (!isLocale(locale)) notFound();
//   const d = dicts[locale];
//   return (
//     <div className="px-[5vw] pb-20">
//       <Hero locale={locale} d={d} />
//       <SectionHead eyebrow="SYS.01 // PORTFOLIO" title={d.featured} />
//     <ProjectGrid projects={projects} locale={locale} d={d} />
//       <div className="mt-8">
//         <Link href={`/${locale}/projects`} className="btn">{d.viewAll}</Link>
//       </div>
//       <SectionHead eyebrow={d.lab.eyebrow} title={d.lab.title} />
//       <AtmosphereLab lab={d.lab} />
//       <Process d={d} />
//      <ContactCta locale={locale} d={d} />
//     </div>
//   );
// }



import Link from "next/link";
import { notFound } from "next/navigation";

import AtmosphereLab from "@/components/AtmosphereLab";
import ContactCta from "@/components/ContactCta";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import SectionHead from "@/components/SectionHead";

import { dicts, isLocale } from "@/lib/i18n";
import { projects } from "@/lib/projects";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const d = dicts[locale];

  return (
    <main className="px-[5vw] pb-20">
      {/* HERO */}
      <Hero locale={locale} d={d} />

      {/* SELECTED PROJECTS */}
      <section className="pt-20">
        <SectionHead
          eyebrow="SYS.01 // SELECTED WORK"
          title={d.featured}
        />

        <FeaturedProjects
          projects={projects}
          locale={locale}
          d={d}
        />

        <div className="mt-10 flex justify-end">
          <Link href={`/${locale}/projects`} className="btn">
            {d.viewAll}
          </Link>
        </div>
      </section>

      {/* ATMOSPHERE LAB */}
      <section className="pt-20">
        <SectionHead
          eyebrow={d.lab.eyebrow}
          title={d.lab.title}
        />

       <AtmosphereLab lab={d.lab} rtl={locale === "fa"} />
      </section>

      {/* DESIGN PROCESS */}
      <section className="pt-20">
        <Process d={d} />
      </section>

      {/* CONTACT */}
      <section className="pt-20">
        <ContactCta locale={locale} d={d} />
      </section>
    </main>
  );
}
