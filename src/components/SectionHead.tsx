// "use client";
// import { useEffect, useRef } from "react";
// import { isPaused, scramble } from "@/lib/motion";

// export default function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
//   const cap = useRef<HTMLDivElement>(null);
//   const h2 = useRef<HTMLHeadingElement>(null);
//   useEffect(() => {
//     const io = new IntersectionObserver(([e]) => {
//       if (!e.isIntersecting) return;
//       io.disconnect();
//       h2.current?.classList.add("in");
//       if (cap.current && !isPaused()) scramble(cap.current, eyebrow);
//     }, { threshold: 0.5 });
//     if (h2.current) io.observe(h2.current);
//     return () => io.disconnect();
//   }, [eyebrow]);
//   return (
//     <div className="mb-8 mt-16">
//       <div ref={cap} className="cap">{eyebrow}</div>
//       <h2 ref={h2} className="cl mt-2 text-3xl font-semibold md:text-4xl">{title}</h2>
//     </div>
//   );
// }


"use client";
import { useEffect, useRef } from "react";
import { isPaused, scramble } from "@/lib/motion";

export default function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  const cap = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const h2 = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      h2.current?.classList.add("in");
      row.current?.classList.add("in");
      if (cap.current && !isPaused()) scramble(cap.current, eyebrow);
    }, { threshold: 0.5 });
    if (h2.current) io.observe(h2.current);
    return () => io.disconnect();
  }, [eyebrow]);
  return (
    <div className="mb-8 mt-16">
      <div ref={cap} className="cap">{eyebrow}</div>
      <div ref={row} className="sec-row mt-2 flex items-baseline gap-5">
        <h2 ref={h2} className="cl sec-title">{title}</h2>
        <span className="rule" />
      </div>
    </div>
  );
}