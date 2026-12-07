import type { Metadata } from "next";
import { HTML_LANG, LOCALES, OG_LOCALE, type Locale } from "./i18n";
import { alternatesOf, pathOf, type View } from "./routes";
import { site } from "./site";

/** Canonical address, hreflang for the three languages (x-default = Portuguese) and Open Graph. */
export function pageMetadata(view: View, lang: Locale, title: string, description: string): Metadata {
  const paths = alternatesOf(view);
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], paths[l]]));
  languages["x-default"] = paths.pt;
  return {
    title,
    description,
    alternates: { canonical: pathOf(view, lang), languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      url: pathOf(view, lang),
      title,
      description,
    },
    twitter: { card: "summary_large_image" },
  };
}
