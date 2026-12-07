"use client";
import { useEffect, useRef } from "react";
import { isPaused } from "@/lib/motion";

type P = { x: number; y: number; vx: number; vy: number; r: number };

export default function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const cx = cv?.getContext("2d");
    const host = cv?.parentElement;
    if (!cv || !cx || !host) return;
    let W = 0, H = 0, vis = false, raf = 0, pts: P[] = [];
    const ms = { x: -9999, y: -9999 };
    const rs = () => {
      const r = host.getBoundingClientRect();
      W = cv.width = r.width; H = cv.height = r.height;
      pts = Array.from({ length: W < 640 ? 34 : 62 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: 1 + Math.random() * 1.5 }));
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !W) rs(); }, { threshold: 0.05 });
    io.observe(host);
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); ms.x = e.clientX - r.left; ms.y = e.clientY - r.top; };
    const leave = () => { ms.x = ms.y = -9999; };
    const resize = () => { if (vis) rs(); };
    host.addEventListener("pointermove", move); host.addEventListener("pointerleave", leave); addEventListener("resize", resize);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!vis || !W || document.hidden || isPaused()) return;
      cx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - ms.x, dy = p.y - ms.y, d = Math.hypot(dx, dy);
        if (d < 130 && d > 0.1) { p.x += (dx / d) * 0.6; p.y += (dy / d) * 0.6; }
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.3); cx.fillStyle = "rgba(111,149,255,.55)"; cx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 130) { cx.beginPath(); cx.moveTo(pts[i].x, pts[i].y); cx.lineTo(pts[j].x, pts[j].y); cx.strokeStyle = `rgba(111,149,255,${(1 - d / 130) * 0.22})`; cx.stroke(); }
      }
    };
    loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}