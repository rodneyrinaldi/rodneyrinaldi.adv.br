import { HTML_LANG, pick, type Locale } from "@/lib/i18n";
import { situations } from "@/lib/content";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";

/** Site-wide structured data (JSON-LD): the site, the lawyer, the legal service. */
export function StructuredData({ lang }: { lang: Locale }) {
  const { address } = site.contact;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: ["pt-BR", "en", "es"],
        publisher: { "@id": `${site.url}/#advogado` },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#advogado`,
        name: site.author.name,
        jobTitle: pick(t.roleShort, lang),
        identifier: site.author.registration,
        image: `${site.url}/brand/perfil.jpg`,
        knowsAbout: situations.map((s) => pick(s.text, lang).group),
        sameAs: [site.herdeiUrl, site.blogUrl, ...site.social.map((s) => s.url)],
      },
      {
        "@type": "LegalService",
        "@id": `${site.url}/#escritorio`,
        name: `${site.author.name} · ${pick(t.roleShort, lang)}`,
        url: `${site.url}/`,
        founder: { "@id": `${site.url}/#advogado` },
        telephone: site.contact.phoneE164,
        email: site.contact.email,
        inLanguage: HTML_LANG[lang],
        address: {
          "@type": "PostalAddress",
          streetAddress: address.street,
          addressLocality: address.city,
          addressRegion: address.state,
          addressCountry: "BR",
        },
        areaServed: "BR",
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
