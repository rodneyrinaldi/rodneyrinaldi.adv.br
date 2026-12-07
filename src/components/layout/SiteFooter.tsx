import { pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { addressLine, cityLine, phoneDisplay, site, whatsappUrl } from "@/lib/site";
import { t } from "@/lib/texts";
import { Lockup } from "../Brand";
import styles from "./SiteFooter.module.css";

/** Footer on every page (D-011, herdei model): who, contact, the site's links, legal line. */
export function SiteFooter({ lang }: { lang: Locale }) {
  const links = [
    { href: pathOf("situations", lang), label: pick(t.navSituations, lang) },
    { href: pathOf("readings", lang), label: pick(t.navReadings, lang) },
    { href: pathOf("about", lang), label: pick(t.navAbout, lang) },
    { href: pathOf("help", lang), label: pick(t.navHelp, lang) },
    { href: pathOf("privacy", lang), label: pick(t.privacy, lang) },
  ];
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.who}>
              <Lockup role={pick(t.roleShort, lang)} />
              <span className="sr-only">{site.author.name}</span>
            </div>
            <p>{pick(t.footerAbout, lang)}</p>
          </div>
          <div>
            <h2 className={styles.heading}>{pick(t.footerContact, lang)}</h2>
            <ul className={styles.list}>
              <li>
                <a href={whatsappUrl(lang)} target="_blank" rel="noopener">
                  {phoneDisplay(lang)} · WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              <li>
                {addressLine()}
                <br />
                {cityLine()}
              </li>
              <li>{site.author.registration}</li>
            </ul>
          </div>
          <div>
            <h2 className={styles.heading}>{pick(t.footerSite, lang)}</h2>
            <ul className={styles.list}>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              <li>
                <a href={site.herdeiUrl} target="_blank" rel="noopener">
                  {pick(t.herdeiLink, lang)}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.legal}>
          <span>{pick(t.legal, lang)}</span>
          <span>© 2026 {site.author.name}</span>
        </div>
      </div>
    </footer>
  );
}
