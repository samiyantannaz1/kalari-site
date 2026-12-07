// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import { locales, type Dict, type Locale } from "@/lib/i18n";

// export default function Header({ locale, d }: { locale: Locale; d: Dict }) {
//   const path = usePathname() ?? `/${locale}`;
//   const [sc, setSc] = useState(false);
//   const [prog, setProg] = useState(0);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const f = () => {
//       const h = document.documentElement.scrollHeight - innerHeight;
//       setSc(scrollY > 40);
//       setProg(h > 0 ? (scrollY / h) * 100 : 0);
//     };
//     f();
//     addEventListener("scroll", f, { passive: true });
//     return () => removeEventListener("scroll", f);
//   }, []);

//   useEffect(() => setOpen(false), [path]);

//   const items = [["", d.nav.home], ["/projects", d.nav.projects], ["/about", d.nav.about], ["/contact", d.nav.contact]] as const;
//   const link = "nav-link relative py-1 text-sm text-mut transition-colors hover:text-white ltr:font-mono ltr:text-[11px] ltr:uppercase ltr:tracking-[.18em]";

//   return (
//     <>
//       <div className="fixed left-0 top-0 z-[200] h-0.5 bg-gradient-to-r from-[#2b4fa8] to-glow shadow-[0_0_12px_rgba(111,149,255,.35)]" style={{ width: `${prog}%` }} />

//       <header className={`fixed inset-x-0 top-[2px] z-[100] flex items-center justify-between border-b px-[5vw] transition-all duration-300 ${sc ? "border-line bg-[rgba(5,11,26,.82)] py-2.5 backdrop-blur-[14px]" : "border-transparent py-4"}`}>
//         <Link href={`/${locale}`} className="leading-tight">
//           <span className="text-lg font-semibold">{d.brand}</span>
//           <small className="block text-[8.5px] font-semibold text-glow ltr:tracking-[.5em]">{d.brandSub}</small>
//         </Link>

//         <div className="flex items-center gap-7">
//           <nav className="flex items-center gap-7 max-sm:hidden" aria-label="Primary">
//             {items.map(([href, label]) => (
//               <Link key={href} href={`/${locale}${href}`} className={`${link} ${path === `/${locale}${href}` ? "on text-white" : ""}`}>{label}</Link>
//             ))}
//           </nav>

//           <Link href={`/${locale}/contact`} className="bg-glow px-4 py-2.5 text-xs font-semibold text-[#06112b] shadow-[0_0_18px_rgba(111,149,255,.35)] transition-shadow hover:shadow-[0_0_30px_rgba(111,149,255,.6)] max-sm:hidden ltr:font-mono ltr:uppercase ltr:tracking-[.2em]">
//             {d.nav.cta}
//           </Link>

//           <div className="flex border border-line bg-panel/60 backdrop-blur" role="group" aria-label="Language">
//             {locales.map((l) => (
//               <Link key={l} href={path.replace(/^\/(fa|en)/, `/${l}`)} hrefLang={l} aria-current={l === locale}
//                 className={`px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[.12em] transition-colors ${l === locale ? "bg-glow text-ink shadow-[0_0_16px_rgba(111,149,255,.35)]" : "text-mut hover:text-white"}`}>
//                 {l === "fa" ? "FA" : "EN"}
//               </Link>
//             ))}
//           </div>

//           <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu" className="relative z-[101] min-h-11 min-w-11 text-2xl sm:hidden">
//             {open ? "×" : "☰"}
//           </button>
//         </div>
//       </header>

//       {/* منوی تمام‌صفحه‌ی موبایل: بیرون از هدر تا backdrop-filter آن را محدود نکند */}
//       <nav className={`fixed inset-0 z-[99] flex-col items-center justify-center gap-9 bg-ink/95 sm:hidden ${open ? "flex" : "hidden"}`} aria-label="Mobile">
//         {items.map(([href, label]) => (
//           <Link key={href} href={`/${locale}${href}`} className="text-xl text-white">{label}</Link>
//         ))}
//         <Link href={`/${locale}/contact`} className="bg-glow px-6 py-3 font-semibold text-[#06112b]">{d.nav.cta}</Link>
//       </nav>
//     </>
//   );
// }


"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { locales, type Dict, type Locale } from "@/lib/i18n";

export default function Header({ locale, d }: { locale: Locale; d: Dict }) {
  const path = usePathname() ?? `/${locale}`;
  const [sc, setSc] = useState(false);
  const [prog, setProg] = useState(0);
  const [open, setOpen] = useState(false);
  const en = locale === "en";
  const navDir = en ? "ltr" : "rtl";

  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setSc(scrollY > 40);
      setProg(h > 0 ? (scrollY / h) * 100 : 0);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const items = [["", d.nav.home], ["/projects", d.nav.projects], ["/about", d.nav.about], ["/contact", d.nav.contact]] as const;
  const link = `nav-link relative py-1 text-mut transition-colors hover:text-white ${en ? "font-mono text-[13px] uppercase tracking-[.18em]" : "text-base"}`;

  return (
    <>
      <div className="fixed left-0 top-0 z-[200] h-0.5 bg-gradient-to-r from-[#2b4fa8] to-glow shadow-[0_0_12px_rgba(111,149,255,.35)]" style={{ width: `${prog}%` }} />

      {/* چینش همیشه چپ‌به‌راست: لوگو چپ، منو وسط، زبان راست */}
      <header dir="ltr" className={`fixed inset-x-0 top-[2px] z-[100] grid grid-cols-[1fr_auto_1fr] items-center border-b px-[5vw] transition-all duration-300 max-sm:grid-cols-[1fr_auto] ${sc ? "border-line bg-[rgba(5,11,26,.82)] py-3 backdrop-blur-[14px]" : "border-transparent py-5"}`}>

        <Link href={`/${locale}`} aria-label="Hossein Kalari" className="justify-self-start leading-none">
          <span className="block text-[17px] font-bold tracking-[.12em] sm:text-[22px]" style={{ fontFamily: "var(--font-display), sans-serif" }}>HOSSEIN KALARI</span>
          <small className="mt-1.5 block text-[9px] font-semibold tracking-[.5em] text-glow sm:text-[10px]">ARCHITECT</small>
        </Link>

        <nav dir={navDir} className="flex items-center gap-10 max-sm:hidden" aria-label="Primary">
          {items.map(([href, label]) => (
            <Link key={href} href={`/${locale}${href}`} className={`${link} ${path === `/${locale}${href}` ? "on text-white" : ""}`}>{label}</Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-5">
          <Link href={`/${locale}/contact`} className={`bg-glow px-6 py-3 font-semibold text-[#06112b] shadow-[0_0_18px_rgba(111,149,255,.35)] transition-shadow hover:shadow-[0_0_30px_rgba(111,149,255,.6)] max-sm:hidden ${en ? "font-mono text-xs uppercase tracking-[.2em]" : "text-sm"}`}>
            {d.nav.cta}
          </Link>

          <div className="flex border border-line bg-panel/60 backdrop-blur" role="group" aria-label="Language">
            {locales.map((l) => (
              <Link key={l} href={path.replace(/^\/(fa|en)/, `/${l}`)} hrefLang={l} aria-current={l === locale}
                className={`px-4 py-2 font-mono text-xs font-semibold tracking-[.12em] transition-colors ${l === locale ? "bg-glow text-ink shadow-[0_0_16px_rgba(111,149,255,.35)]" : "text-mut hover:text-white"}`}>
                {l === "fa" ? "FA" : "EN"}
              </Link>
            ))}
          </div>

          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Menu" className="relative z-[101] min-h-11 min-w-11 text-2xl sm:hidden">
            {open ? "×" : "☰"}
          </button>
        </div>
      </header>

      {/* منوی تمام‌صفحه‌ی موبایل */}
      <nav dir={navDir} className={`fixed inset-0 z-[99] flex-col items-center justify-center gap-9 bg-ink/95 sm:hidden ${open ? "flex" : "hidden"}`} aria-label="Mobile">
        {items.map(([href, label]) => (
          <Link key={href} href={`/${locale}${href}`} className="text-2xl text-white">{label}</Link>
        ))}
        <Link href={`/${locale}/contact`} className="bg-glow px-7 py-3.5 text-base font-semibold text-[#06112b]">{d.nav.cta}</Link>
      </nav>
    </>
  );
}