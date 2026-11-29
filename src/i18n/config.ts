import type { Locale } from "./types";
import { en } from "./dictionaries/en";
import { fa } from "./dictionaries/fa";
import { tr } from "./dictionaries/tr";
import type { Dictionary } from "./types";

export const locales: Locale[] = ["en", "fa", "tr"];
export const defaultLocale: Locale = "en";
export const STORAGE_KEY = "portfolio-locale";

export const localeMeta: Record<
  Locale,
  { name: string; nativeName: string; dir: "ltr" | "rtl"; htmlLang: string }
> = {
  en: { name: "English", nativeName: "EN", dir: "ltr", htmlLang: "en" },
  fa: { name: "Persian", nativeName: "فا", dir: "rtl", htmlLang: "fa" },
  tr: { name: "Turkish", nativeName: "TR", dir: "ltr", htmlLang: "tr" },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fa, tr };

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
