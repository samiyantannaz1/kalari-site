"use client";
import { useEffect, useRef } from "react";
import { isPaused } from "@/lib/motion";

export default function Aura() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(pointer:fine)").matches) return;
    let tx = 0, ty = 0, ax = 0, ay = 0, running = false;
    const loop = () => {
      ax += (tx - ax) * 0.16; ay += (ty - ay) * 0.16;
      el.style.transform = `translate(${ax}px,${ay}px)`;
      if (Math.abs(tx - ax) > 0.5 || Math.abs(ty - ay) > 0.5) requestAnimationFrame(loop); else running = false;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      el.style.opacity = isPaused() || (e.target as HTMLElement).closest("[data-noaura]") ? "0" : "1";
      if (!running) { running = true; requestAnimationFrame(loop); }
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[4] -ml-[220px] -mt-[220px] h-[440px] w-[440px] rounded-full opacity-0 mix-blend-screen transition-opacity duration-500"
    style={{ background: "radial-gradient(circle, rgba(111,149,255,.13), transparent 70%)" }} />;
}