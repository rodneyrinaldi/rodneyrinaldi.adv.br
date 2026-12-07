/**
 * Languages (D-010). Portuguese lives at the root ("/"), English at "/en", Spanish at "/es".
 * Every visible text is written as a tuple [pt, en, es], so the three versions stay side by side.
 */
export const LOCALES = ["pt", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";

/** A text in the three languages, in the order of LOCALES. */
export type Tr<T = string> = readonly [T, T, T];

export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en", es: "es" };
export const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US", es: "es_ES" };
export const LANGUAGE_NAME: Record<Locale, string> = { pt: "Português", en: "English", es: "Español" };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Picks the version of a tuple for a language. */
export function pick<A, B, C>(tr: readonly [A, B, C], lang: Locale): A | B | C {
  return tr[LOCALES.indexOf(lang)] as A | B | C;
}

/** Path prefix of a language: "" for Portuguese, "/en" or "/es" otherwise. */
export function prefix(lang: Locale): string {
  return lang === DEFAULT_LOCALE ? "" : `/${lang}`;
}
