// "use client";
// import { useEffect, useState } from "react";

// export default function HudClock() {
//   const [t, setT] = useState("--:--:--");
//   useEffect(() => {
//     const f = () => setT(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()));
//     f();
//     const id = setInterval(f, 1000);
//     return () => clearInterval(id);
//   }, []);
//   return <span>TEH · {t}</span>;
// }


"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

export default function HudClock({ locale }: { locale: Locale }) {
  const [t, setT] = useState({ d: "----/--/--", h: "--:--:--" });
  useEffect(() => {
    const tz = "Asia/Tehran";
    const df = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR-u-ca-persian-nu-latn" : "en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
    const tf = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const f = () => { const n = new Date(); setT({ d: df.format(n), h: tf.format(n) }); };
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, [locale]);
  return (
    <>
      <span>{t.d}</span>
      <span>TEH · {t.h}</span>
    </>
  );
}