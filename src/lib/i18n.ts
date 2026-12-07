import { en } from "@/messages/en";
import { fa } from "@/messages/fa";

export const locales = ["fa", "en"] as const;
export type Locale = (typeof locales)[number];
export type Dict = typeof en;
export const dicts: Record<Locale, Dict> = { fa, en };
export const isLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);
export const dirOf = (l: Locale) => (l === "fa" ? "rtl" : "ltr");