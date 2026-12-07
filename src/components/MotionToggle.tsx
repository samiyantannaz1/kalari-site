"use client";
import { useEffect, useState } from "react";

export default function MotionToggle({ pause, play }: { pause: string; play: string }) {
  const [p, setP] = useState(false);
  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem("paused") === "1"; } catch {}
    const v = saved || matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.toggle("paused", v);
    setP(v);
  }, []);
  const toggle = () => {
    const v = !p;
    document.documentElement.classList.toggle("paused", v);
    try { localStorage.setItem("paused", v ? "1" : "0"); } catch {}
    setP(v);
  };
  return <button onClick={toggle} className="border border-line px-3 py-1 text-xs text-mut hover:text-white">{p ? play : pause}</button>;
}