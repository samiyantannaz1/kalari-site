
import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import HudClock from "./HudClock";
import Media from "./Media";
import ParticleCanvas from "./ParticleCanvas";

export default function Hero({ locale, d }: { locale: Locale; d: Dict }) {
  const tk = d.ticker.map((x) => <span key={x}>{x}</span>);

  return (
    <div className="hero-bg relative -mx-[5vw] flex min-h-[100svh] items-end overflow-hidden px-[5vw] pb-28 pt-32 max-sm:pb-24 max-sm:pt-36">

      {site.heroVideo ? (
        // <div className="absolute inset-y-0 left-[150px] right-[150px] overflow-hidden rounded-2xl">
        <div className="absolute inset-0 overflow-hidden rounded-none md:inset-y-0 md:left-[150px] md:right-[150px] md:rounded-2xl">
          <video
            className="h-full w-full object-cover"
            src={asset(site.heroVideo)}
            poster={asset(site.heroImage)}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
          />
        </div>
      ) : site.heroImage ? (
        <div className="absolute inset-0">
          <Media
            src={site.heroImage}
            gradient="none"
            alt=""
            sizes="100vw"
          />
        </div>
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent via-40% to-ink/95" />

      <ParticleCanvas />

      <span className="scan" />

      <aside className="hfr pointer-events-none absolute inset-[22px] z-[2]">
        <i />
        <i />
        <i />
        <i />
      </aside>

      <div
        aria-hidden
        className="absolute end-[5vw] top-24 z-[1] flex flex-col items-end gap-1 max-sm:hidden rtl:items-start"
      >
        <div
          dir="ltr"
          className="flex flex-col gap-1 font-mono text-[10.5px] uppercase tracking-[.22em] text-mut rtl:items-start ltr:items-end"
        >
          <HudClock locale={locale} />
          <span>35.69Â°N 51.39Â°E</span>
          <b className="font-normal text-glow">â— SYS.READY</b>
        </div>
      </div>

      <div className="hero-in relative z-[1] w-full">
        <div className="cap hero-cap mb-4">{d.hero.cap}</div>

        <h1 className="hero-h1">
          <span>{d.hero.l1}</span>
          <span className="ol">{d.hero.l2}</span>
        </h1>

        <p className="my-6 max-w-xl text-lg text-mut max-sm:my-5 max-sm:text-sm">
          {d.hero.sub}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link
            href={`/${locale}/contact`}
            className="btn btn-fill w-full justify-center sm:w-auto"
          >
            {d.hero.cta2}
          </Link>

          <Link
            href={`/${locale}/projects`}
            className="btn w-full justify-center sm:w-auto"
          >
            {d.hero.cta1}
          </Link>
        </div>
      </div>

      <aside
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-[2] overflow-hidden border-t border-glow/20 bg-ink/65 py-2.5"
        dir="ltr"
      >
        <div className="tk-track">
          {tk}
          <span>â–ª</span>
          {tk}
          <span>â–ª</span>
        </div>
      </aside>

    </div>
  );
}

