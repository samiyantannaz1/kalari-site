// // import type { Dict } from "@/lib/i18n";
// // import Reveal from "./Reveal";
// // import SectionHead from "./SectionHead";

// // export default function Process({ d }: { d: Dict }) {
// //   return (
// //     <>
// //       <SectionHead eyebrow={d.process.eyebrow} title={d.process.title} />
// //       <Reveal className="steps grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-line bg-line">
// //         {d.process.steps.map((s, k) => (
// //           <div key={s.t} className="step p-6">
// //             <b className="font-mono text-xs tracking-widest text-glow">/0{k + 1}</b>
// //             <h3 className="mb-2 mt-3 text-lg font-semibold">{s.t}</h3>
// //             <p className="text-sm text-mut">{s.d}</p>
// //           </div>
// //         ))}
// //       </Reveal>
// //     </>
// //   );
// // }



// import type { Dict } from "@/lib/i18n";
// import Reveal from "./Reveal";
// import SectionHead from "./SectionHead";

// export default function Process({ d }: { d: Dict }) {
//   return (
//     <>
//       <SectionHead eyebrow={d.process.eyebrow} title={d.process.title} />

//       <Reveal className="steps grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-px border border-line bg-line">
//         {d.process.steps.map((s, k) => (
//           <div key={s.t} className="step p-6">
//             <b className="font-mono text-xs tracking-widest text-glow">
//               /0{k + 1}
//             </b>
//             <h3 className="mb-2 mt-3 text-lg font-semibold">{s.t}</h3>
//             <p className="text-sm text-mut">{s.d}</p>
//           </div>
//         ))}
//       </Reveal>
//     </>
//   );
// }


import type { Dict } from "@/lib/i18n";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Process({ d }: { d: Dict }) {
  return (
    <section className="-mx-[5vw] mt-24 border-t border-line px-[5vw]">
      <SectionHead eyebrow={d.process.eyebrow} title={d.process.title} />
      <Reveal className="steps grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {d.process.steps.map((s, k) => (
          <div key={s.t} className="step px-6 pb-9 pt-8">
            <span className="font-mono text-[11px] tracking-[.2em] text-glow">/0{k + 1}</span>
            <h3 className="mb-2.5 mt-4 text-[clamp(16px,1.5vw,19px)] font-semibold leading-snug">{s.t}</h3>
            <p className="text-[14.5px] text-[#a9bcc9]">{s.d}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}