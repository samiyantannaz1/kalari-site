
// import Link from "next/link";
// import type { Dict, Locale } from "@/lib/i18n";
// import { site } from "@/lib/site";
// import DriftCanvas from "./DriftCanvas";
// import Reveal from "./Reveal";

// export default function ContactCta({
//   locale,
//   d,
// }: {
//   locale: Locale;
//   d: Dict;
// }) {
//   return (
//     <section className="relative -mx-[5vw] mt-24 overflow-hidden px-[5vw] pb-16 pt-28 text-center">
//       <DriftCanvas />

//       <div className="relative z-10">
//         <p className="cap">{d.cta.kicker}</p>

//         <Reveal>
//           <Link
//             href={`/${locale}/contact`}
//             className="big-outline mt-4 inline-block"
//           >
//             {d.cta.big}
//           </Link>
//         </Reveal>

//         <Reveal className="mt-9 flex flex-wrap justify-center gap-4">
//           <a className="contact-chip" href={`mailto:${site.email}`}>
//             <span aria-hidden>✉</span> {site.email}
//           </a>

//           <a
//             className="contact-chip"
//             href={`https://wa.me/${site.whatsapp}`}
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <span aria-hidden>✆</span> +{site.whatsapp}
//           </a>
//         </Reveal>

//         {(site.instagram || site.youtube) && (
//           <div className="mt-10 flex justify-center gap-6 text-sm text-mut">
//             {site.instagram && (
//               <a
//                 className="hover:text-glow"
//                 href={site.instagram}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 Instagram
//               </a>
//             )}

//             {site.youtube && (
//               <a
//                 className="hover:text-glow"
//                 href={site.youtube}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 YouTube
//               </a>
//             )}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }



import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import DriftCanvas from "./DriftCanvas";
import Reveal from "./Reveal";

export default function ContactCta({
  locale,
  d,
}: {
  locale: Locale;
  d: Dict;
}) {
  const hasContact = site.email || site.whatsapp;

  return (
    <section className="relative -mx-[5vw] mt-24 overflow-hidden px-[5vw] pb-16 pt-28 text-center">
      <DriftCanvas />

      <div className="relative z-10">
        <p className="cap">{d.cta.kicker}</p>

        <Reveal>
          <Link
            href={`/${locale}/contact`}
            className="big-outline mt-4 inline-block"
          >
            {d.cta.big}
          </Link>
        </Reveal>

        {hasContact && (
          <Reveal className="mt-9 flex flex-wrap justify-center gap-4">
            {site.email && (
              <a className="contact-chip" href={`mailto:${site.email}`}>
                <span aria-hidden>✉</span> {site.email}
              </a>
            )}

            {site.whatsapp && (
              <a
                className="contact-chip"
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span aria-hidden>✆</span> +{site.whatsapp}
              </a>
            )}
          </Reveal>
        )}

        {(site.instagram || site.youtube) && (
          <div className="mt-10 flex justify-center gap-6 text-sm text-mut">
            {site.instagram && (
              <a
                className="hover:text-glow"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            )}

            {site.youtube && (
              <a
                className="hover:text-glow"
                href={site.youtube}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
