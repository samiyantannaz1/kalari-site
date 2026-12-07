"use client";
import { useEffect, useRef, type ReactNode } from "react";

export default function Reveal({ children, className = "", wipe = false }: { children: ReactNode; className?: string; wipe?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = () => { removeEventListener("scroll", check); removeEventListener("resize", check); };
    function check() {
      const r = el!.getBoundingClientRect();
      if (r.top < innerHeight * 0.95 && r.bottom > 0) { el!.classList.add("in"); stop(); }
    }
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    const id = requestAnimationFrame(check);
    const t = setTimeout(check, 400);
    return () => { cancelAnimationFrame(id); clearTimeout(t); stop(); };
  }, []);
  return <div ref={ref} className={`rv ${wipe ? "wipe" : ""} ${className}`}>{children}</div>;
}