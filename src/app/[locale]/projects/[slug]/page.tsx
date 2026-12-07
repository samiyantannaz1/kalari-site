import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery, { type Shot } from "../../../../components/Gallery";
import Media from "../../../../components/Media";
import { asset } from "@/lib/asset";
import { dicts, isLocale, locales } from "@/lib/i18n";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return isLocale(locale) && p ? { title: p.title[locale], description: p.idea[locale] } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!isLocale(locale) || !p) notFound();
  const d = dicts[locale];
  const shots: Shot[] = p.renders.length
    ? p.renders.map((src) => ({ src, gradient: p.gradient, alt: p.title[locale] }))
    : [0, 1, 2].map((k) => ({ gradient: p.gradient, filter: `brightness(${0.8 + k * 0.2})`, alt: p.title[locale] }));
  return (
    <article className="px-[5vw] pb-20">
      <Link href={`/${locale}/projects`} className="my-7 inline-block text-sm text-mut hover:text-white">{d.project.back}</Link>
      <h1 className="mt-1 text-4xl font-semibold md:text-6xl">{p.title[locale]}</h1>
      <div className="my-6 flex flex-wrap gap-8 text-sm text-mut">
        <span>{d.project.idea}: <b className="font-normal text-white">{p.idea[locale]}</b></span>
        <span>{d.project.role}: <b className="font-normal text-white">{p.role[locale]}</b></span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden border border-line">
        <Media src={p.cover} gradient={p.gradient} alt={p.title[locale]} sizes="100vw" />
      </div>
      <h2 className="mb-5 mt-14 text-2xl font-semibold">{d.project.renders}</h2>
      <Gallery shots={shots} close={d.aria.close} prev={d.aria.prev} next={d.aria.next} />
      <h2 className="mb-5 mt-14 text-2xl font-semibold">{d.project.video}</h2>
      {p.video
        ? <video controls preload="metadata" className="aspect-video w-full border border-line" src={asset(p.video)} />
        : <div className="flex aspect-video items-center justify-center border border-dashed border-line bg-panel text-mut">{d.project.videoSoon}</div>}
    </article>
  );
}

