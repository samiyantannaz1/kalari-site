
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { Dict } from "@/lib/i18n";
import { isPaused } from "@/lib/motion";
import { asset } from "@/lib/asset";

type Lab = Dict["lab"];

// 01 = Clean = before.webp Ø› 02..10 = style-02.webp ... style-10.webp
const BEFORE = asset("/images/style-lab/before.webp") as string;

const imageOf = (i: number) =>
  i === 0
    ? BEFORE
    : (asset(`/images/style-lab/style-${String(i + 1).padStart(2, "0")}.webp`) as string);

const pad = (n: number) => String(n + 1).padStart(2, "0");

const MIN = 15;
const MAX = 85;
const HOLD = 3000;
const RESUME = 3000;
const SPEED = 0.02;
const AUTOPLAY = 6000;

/* ØªØµÙˆÛŒØ± Ú©Ø§Ù…Ù„ Ø±ÙˆÛŒ Ù†Ø³Ø®Ù‡ Ù…Ø­Ùˆ Ø®ÙˆØ¯Ø´ */
function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute inset-0">
      <img
        src={src}
        alt=""
        aria-hidden
        draggable={false}
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-50"
      />

      <img
        src={src}
        alt={alt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}

export default function AtmosphereLab({
  lab,
  rtl = false,
}: {
  lab: Lab;
  rtl?: boolean;
}) {
  const styles = lab.styles;
  const N = styles.length;
  const dir = rtl ? "rtl" : "ltr";

  const box = useRef<HTMLElement>(null);
  const handle = useRef<HTMLButtonElement>(null);

  const cur = useRef(0);
  const xRef = useRef(50);
  const dirRef = useRef(-1);

  const holdUntil = useRef(0);
  const resumeAt = useRef(0);

  const dragging = useRef(false);
  const visible = useRef(false);
  const userPaused = useRef(false);

  // ÙˆØ¶Ø¹ÛŒØª Ù„Ø­Ø¸Ù‡â€ŒØ§ÛŒ Ù¾Ø®Ø´ Ø¨Ø±Ø§ÛŒ Ø­Ù„Ù‚Ù‡ Ø§Ù†ÛŒÙ…ÛŒØ´Ù†
  const playingRef = useRef(false);

  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [swap, setSwap] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);
  const [playing, setPlaying] = useState(false);

  // Ù‡Ù…Ú¯Ø§Ù…â€ŒØ³Ø§Ø²ÛŒ ref Ø¨Ø§ ÙˆØ¶Ø¹ÛŒØª React
  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  /* Ù…ÙˆÙ‚Ø¹ÛŒØª Ù†ÙˆØ§Ø± Ø¨Ø¯ÙˆÙ† Ø±Ù†Ø¯Ø± Ø¯ÙˆØ¨Ø§Ø±Ù‡ React */
  const setX = useCallback((v: number) => {
    xRef.current = v;

    box.current?.style.setProperty("--x", `${v}%`);

    handle.current?.setAttribute(
      "aria-valuenow",
      String(Math.round(v))
    );
  }, []);

  useEffect(() => {
    setX(50);
  }, [setX]);

  const go = useCallback(
    (n: number) => {
      if (N === 0) return;

      const nn = (n + N) % N;

      setPrev(cur.current);
      cur.current = nn;

      setI(nn);
      setSwap((v) => v + 1);

      setSeen((s) => (s.includes(nn) ? s : [...s, nn]));
    },
    [N]
  );

  /* ØªØºÛŒÛŒØ± Ø®ÙˆØ¯Ú©Ø§Ø± Ø³Ø¨Ú© */
  useEffect(() => {
    if (!playing || N <= 1) return;

    const id = window.setInterval(() => {
      go(cur.current + 1);
    }, AUTOPLAY);

    return () => window.clearInterval(id);
  }, [playing, N, go]);

  /* ÙÙ‚Ø· ÙˆÙ‚ØªÛŒ Ø¨Ø®Ø´ Ø¯ÛŒØ¯Ù‡ Ù…ÛŒâ€ŒØ´ÙˆØ¯ Ù¾Ø®Ø´ Ø´ÙˆØ¯ */
  useEffect(() => {
    const el = box.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;

        if (e.isIntersecting) {
          if (!userPaused.current && !isPaused()) {
            setPlaying(true);
          }
        } else {
          setPlaying(false);
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);

    return () => io.disconnect();
  }, []);

  /* Ø­Ø±Ú©Øª Ø®ÙˆØ¯Ú©Ø§Ø± Ù†ÙˆØ§Ø± Ø¨Ø§ Ù…Ú©Ø« Ø¯Ø± Ø¯Ùˆ Ø§Ù†ØªÙ‡Ø§ */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const loop = (t: number) => {
      raf = window.requestAnimationFrame(loop);

      const dt = Math.min(64, t - last);
      last = t;

      if (
        !playingRef.current ||
        !visible.current ||
        isPaused() ||
        dragging.current ||
        cur.current === 0
      ) {
        return;
      }

      if (t < resumeAt.current || t < holdUntil.current) {
        return;
      }

      let v = xRef.current + dirRef.current * dt * SPEED;

      if (v <= MIN) {
        v = MIN;
        dirRef.current = 1;
        holdUntil.current = t + HOLD;
      } else if (v >= MAX) {
        v = MAX;
        dirRef.current = -1;
        holdUntil.current = t + HOLD;
      }

      setX(v);
    };

    raf = window.requestAnimationFrame(loop);

    return () => window.cancelAnimationFrame(raf);
  }, [setX]);

  const fromEvent = (e: PointerEvent<HTMLElement>) => {
    const r = box.current?.getBoundingClientRect();

    if (!r) return;

    setX(
      Math.max(
        5,
        Math.min(95, ((e.clientX - r.left) / r.width) * 100)
      )
    );
  };

  const release = () => {
    if (!dragging.current) return;

    dragging.current = false;

    dirRef.current = xRef.current >= 50 ? -1 : 1;

    resumeAt.current = performance.now() + RESUME;
  };

  const active = styles[i];

  if (!active) return null;

  return (
    <section
      ref={box}
      data-noaura
      className="relative -mx-[5vw] mt-24 flex min-h-[92svh] cursor-ew-resize touch-pan-y select-none flex-col justify-between overflow-hidden border-y border-line"
      onPointerDown={(e) => {
        if (
          (e.target as HTMLElement).closest("[data-ctl]") ||
          cur.current === 0
        ) {
          return;
        }

        dragging.current = true;

        e.currentTarget.setPointerCapture(e.pointerId);

        fromEvent(e);
      }}
      onPointerMove={(e) => {
        if (dragging.current) {
          fromEvent(e);
        }
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      {/* ØªØµØ§ÙˆÛŒØ± Ùˆ Ù…Ù‚Ø§ÛŒØ³Ù‡ Ù‚Ø¨Ù„ Ùˆ Ø¨Ø¹Ø¯ */}
      <div dir="ltr" className="absolute inset-0">
        <div className="absolute inset-0">
          <Shot src={BEFORE} alt={lab.before} />
        </div>

        <div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 0 0 var(--x, 50%))" }}
        >
          {styles.map((st, k) => (
            <div
              key={st.name}
              className={`lb ${
                i === k ? "on" : prev === k ? "pv" : ""
              }`}
            >
              {seen.includes(k) && (
                <Shot src={imageOf(k)} alt={st.name} />
              )}
            </div>
          ))}

          {swap > 0 && <span key={swap} className="sl" />}
        </div>

        <div className="pointer-events-none absolute inset-0 z-[3] bg-[linear-gradient(180deg,rgba(5,11,26,.85)_0%,rgba(5,11,26,.08)_30%,rgba(5,11,26,.5)_52%,rgba(5,11,26,.9)_74%,rgba(5,11,26,.96)_100%)]" />

        {i !== 0 && (
          <button
            ref={handle}
            type="button"
            className="hd absolute inset-y-0 z-[4] w-11 -translate-x-1/2 cursor-ew-resize"
            style={{ left: "var(--x, 50%)" }}
            role="slider"
            aria-label={`${lab.before} / ${lab.after}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={50}
            onKeyDown={(e) => {
              if (
                e.key === "ArrowLeft" ||
                e.key === "ArrowRight"
              ) {
                e.preventDefault();

                setX(
                  Math.max(
                    5,
                    Math.min(
                      95,
                      xRef.current +
                        (e.key === "ArrowLeft" ? -5 : 5)
                    )
                  )
                );

                resumeAt.current =
                  performance.now() + RESUME;
              }
            }}
          >
            <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-glow bg-ink/85 text-glow">
          {"\u2039\u203A"}
            </span>

            <span className="absolute end-[calc(50%+8px)] top-[calc(50%+32px)] whitespace-nowrap border border-line bg-ink/70 px-2 font-mono text-[10px] tracking-widest max-sm:hidden">
              {lab.before}
            </span>

            <span className="absolute start-[calc(50%+8px)] top-[calc(50%+32px)] whitespace-nowrap border border-line bg-ink/70 px-2 font-mono text-[10px] tracking-widest max-sm:hidden">
              {lab.after}
            </span>
          </button>
        )}
      </div>

      {/* Ø¹Ù†ÙˆØ§Ù† Ùˆ Ú©Ù†ØªØ±Ù„â€ŒÙ‡Ø§ */}
      <div
        data-ctl
        dir={dir}
        className="relative z-[5] px-[5vw] pt-16 max-sm:pt-24"
      >
        <div className="cap">{lab.eyebrow}</div>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
          <h2
            className="sec-title"
            style={{ fontSize: "clamp(22px,3.4vw,42px)" }}
          >
            {lab.title}
          </h2>

          <span className="hidden h-px min-w-10 flex-1 bg-gradient-to-r from-glow/40 to-transparent md:block" />

          <div
            dir="ltr"
            className="flex w-full items-center gap-3 max-sm:justify-between md:w-auto"
          >
            <button
              type="button"
              onClick={() => {
                const nextPlaying = !playing;

                userPaused.current = playing;
                playingRef.current = nextPlaying;

                setPlaying(nextPlaying);
              }}
              className="border border-glow/30 bg-ink/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[.2em] backdrop-blur hover:border-glow"
            >
              {playing ? lab.pause : lab.play}
            </button>

            <button
              type="button"
              onClick={() => go(cur.current - 1)}
              aria-label="Previous style"
              className="h-10 w-10 border border-glow/30 bg-ink/60 text-lg backdrop-blur hover:border-glow"
            >
            {"\u2039"}
            </button>

            <span className="min-w-16 text-center font-mono text-xs tracking-widest text-mut">
              <b className="font-normal text-glow">{pad(i)}</b> /{" "}
              {pad(N - 1)}
            </span>

            <button
              type="button"
              onClick={() => go(cur.current + 1)}
              aria-label="Next style"
              className="h-10 w-10 border border-glow/30 bg-ink/60 text-lg backdrop-blur hover:border-glow"
            >
        {"\u203A"}
            </button>
          </div>
        </div>
      </div>

      {/* Ø§Ø·Ù„Ø§Ø¹Ø§Øª Ø³Ø¨Ú© Ùˆ Ù…ØªØ±ÛŒØ§Ù„ */}
      <div className="relative z-[5] px-[5vw] pb-6 pt-24">
        <div
          dir={dir}
          className="mb-6 flex flex-wrap items-end justify-between gap-x-16 gap-y-8"
        >
          <div key={i} className="lab-in max-w-xl">
            <div className="cap">
              {pad(i)} â€” {active.name}
            </div>

            <h3 className="mb-3 mt-2 text-[clamp(26px,3.8vw,50px)] font-semibold leading-tight">
              {active.name}
            </h3>

            <p className="max-w-lg text-[15px] text-[#c9d7e1]">
              {active.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6 max-sm:w-full">
            <div>
              <div className="mb-3 text-xs text-mut ltr:font-mono ltr:uppercase ltr:tracking-[.24em]">
                {lab.paletteLabel}
              </div>

              <p className="text-sm">{active.palette}</p>
            </div>

            <div className="min-w-[250px] max-sm:w-full">
              <div className="mb-3 text-xs text-mut ltr:font-mono ltr:uppercase ltr:tracking-[.24em]">
                {lab.materialsLabel}
              </div>

              {active.materials.map((m) => (
                <div
                  key={m.label}
                  className="flex justify-between gap-5 border-t border-glow/20 py-1.5 text-[13px]"
                >
                  <span className="text-mut">{m.label}</span>
                  <span>{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ÙÙ‡Ø±Ø³Øª Ø³Ø¨Ú©â€ŒÙ‡Ø§ */}
        <div
          data-ctl
          dir="ltr"
          className="flex gap-1.5 overflow-x-auto border-t border-glow/20 py-3"
        >
          {styles.map((st, k) => (
            <button
              key={st.name}
              type="button"
              onClick={() => go(k)}
              aria-current={k === i}
              className={`flex shrink-0 items-center gap-3 p-2 pe-4 transition-opacity ${
                k === i
                  ? "opacity-100"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <span
                className={`relative block h-11 w-16 overflow-hidden outline outline-1 outline-offset-2 ${
                  k === i
                    ? "outline-glow shadow-[0_0_14px_rgba(111,149,255,.35)]"
                    : "outline-white/20"
                }`}
              >
                <img
                  src={imageOf(k)}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </span>

              <span className="text-start">
                <span className="block font-mono text-[9px] tracking-[.16em] text-glow">
                  {pad(k)}
                </span>

                <span className="block whitespace-nowrap text-xs">
                  {st.name}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

