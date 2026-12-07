
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Inter,
  JetBrains_Mono,
  Orbitron,
  Vazirmatn,
} from "next/font/google";

import Aura from "../../components/Aura";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import WhatsAppButton from "../../components/WhatsAppButton";

import { dicts, dirOf, isLocale, locales } from "@/lib/i18n";

import "../globals.css";

const vaz = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vaz",
  weight: ["300", "400", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "600"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const d = dicts[locale];

  return {
    title: {
      default: d.meta.title,
      template: `%s | ${d.brand}`,
    },
    description: d.meta.description,
    alternates: {
      languages: {
        fa: "/fa",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const d = dicts[locale];

  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${vaz.variable} ${inter.variable} ${orbitron.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <Header locale={locale} d={d} />

        <main>{children}</main>

        <Footer d={d} />

        <WhatsAppButton />

        <Aura />
      </body>
    </html>
  );
}
