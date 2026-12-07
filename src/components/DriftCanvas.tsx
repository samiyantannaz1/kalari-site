"use client";
import { useEffect, useRef } from "react";
import { isPaused } from "@/lib/motion";

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number };

export default function DriftCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const cx = cv?.getContext("2d");
    const host = cv?.parentElement;
    if (!cv || !cx || !host) return;
    let W = 0, H = 0, vis = false, raf = 0, pts: P[] = [];
    const spawn = (): P => ({
      x: Math.random() * W, y: H + Math.random() * H * 0.3,
      vx: (Math.random() - 0.5) * 0.12, vy: -(0.18 + Math.random() * 0.5),
      r: 0.8 + Math.random() * 2, a: 0.25 + Math.random() * 0.5,
    });
    const rs = () => {
      const r = host.getBoundingClientRect();
      W = cv.width = r.width; H = cv.height = r.height;
      pts = Array.from({ length: W < 640 ? 30 : 54 }, spawn);
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !W) rs(); }, { threshold: 0.05 });
    io.observe(host);
    const resize = () => { if (vis) rs(); };
    addEventListener("resize", resize);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!vis || !W || document.hidden || isPaused()) return;
      cx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10 || p.x < -10 || p.x > W + 10) pts[i] = spawn();
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3);
        cx.fillStyle = `rgba(111,149,255,${p.a})`; cx.fill();
      }
    };
    loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-0 h-full w-full" />;
}