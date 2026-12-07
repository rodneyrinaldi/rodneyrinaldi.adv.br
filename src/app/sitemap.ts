import type { MetadataRoute } from "next";
import { HTML_LANG, LOCALES } from "@/lib/i18n";
import { allViews, alternatesOf } from "@/lib/routes";
import { site } from "@/lib/site";

/** Every public page in the three languages, each with its alternates (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  return allViews()
    .filter((v) => v !== "sent" && v !== "failed")
    .flatMap((view) => {
      const paths = alternatesOf(view);
      const languages = Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l], `${site.url}${paths[l]}`]));
      return LOCALES.map((l) => ({
        url: `${site.url}${paths[l]}`,
        changeFrequency: "monthly" as const,
        priority: view === "home" ? 1 : 0.7,
        alternates: { languages },
      }));
    });
}
