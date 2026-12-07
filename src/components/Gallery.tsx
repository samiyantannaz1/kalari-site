"use client";
import { useCallback, useEffect, useState } from "react";
import Media from "./Media";
import Reveal from "./Reveal";

export interface Shot { src?: string; gradient: string; filter?: string; alt: string }

export default function Gallery({ shots, close, prev, next }: { shots: Shot[]; close: string; prev: string; next: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + shots.length) % shots.length)), [shots.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open, step]);
  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
        {shots.map((s, k) => (
          <Reveal key={k}>
            <button onClick={() => setOpen(k)} className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden border border-line" data-noaura>
              <Media src={s.src} gradient={s.gradient} alt={s.alt} style={{ filter: s.filter }} />
            </button>
          </Reveal>
        ))}
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" dir="ltr" className="fixed inset-0 z-[100] flex items-center justify-center gap-3 bg-[#030710]/95 p-5" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button aria-label={close} onClick={() => setOpen(null)} className="absolute right-5 top-5 h-11 w-11 border border-line text-xl">×</button>
          <button aria-label={prev} onClick={() => step(-1)} className="h-11 w-11 border border-line text-xl">←</button>
          <div className="relative aspect-[16/10] w-full max-w-5xl border border-line">
            <Media src={shots[open].src} gradient={shots[open].gradient} alt={shots[open].alt} sizes="100vw" style={{ filter: shots[open].filter }} />
          </div>
          <button aria-label={next} onClick={() => step(1)} className="h-11 w-11 border border-line text-xl">→</button>
        </div>
      )}
    </>
  );
}