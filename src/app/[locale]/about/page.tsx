
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CountUp from "../../../components/CountUp";
import Reveal from "../../../components/Reveal";
import SectionHead from "../../../components/SectionHead";
import { dicts, isLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return isLocale(locale)
    ? { title: dicts[locale].about.title }
    : {};
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const a = dicts[locale].about;

  return (
    <div className="px-[5vw] pb-20">
      <SectionHead eyebrow="SYS.04 // STUDIO" title={a.title} />

      <div className="grid gap-10 md:grid-cols-2">
        {/* Introduction */}
        <Reveal>
          <p className="text-xl text-white">{a.p1}</p>

          <p className="mt-4 text-mut">{a.p2}</p>

          <p className="mt-4 text-mut">{a.p3}</p>

          {/* Experience & Focus Areas */}
          <div className="mt-6 flex gap-10 text-4xl font-semibold">
            <div>
              <CountUp to={15} />
              +
              <span className="block text-xs font-light text-mut">
                {a.years}
              </span>
            </div>

            <div>
              {a.services.length}
              <span className="block text-xs font-light text-mut">
                {a.areas}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Services */}
        <div className="grid gap-3">
          {a.services.map((s, index) => (
            <Reveal key={s.t}>
              <div className="group relative overflow-hidden border border-line bg-panel p-5 transition-all duration-300 hover:border-accent/50 hover:bg-panel/80">
                <div className="flex items-start gap-4">
                  <span className="pt-1 font-mono text-xs tracking-widest text-accent/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <b className="block text-sm font-medium tracking-wide transition-colors group-hover:text-accent">
                      {s.t}
                    </b>

                    <p className="mt-2 text-sm leading-7 text-mut">
                      {s.d}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-mut/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
                    ↗
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
