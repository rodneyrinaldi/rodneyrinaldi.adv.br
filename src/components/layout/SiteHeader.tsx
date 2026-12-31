import { ArrowLeft, BookOpen, Compass, Handshake, MessageCircle, Scale, ShieldCheck, User } from "lucide-react";
import { pick, prefix, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { t } from "@/lib/texts";
import { BackToB2b } from "../b2b/BackToB2b";
import { Mark } from "../Brand";
import { HeaderShell } from "./HeaderShell";
import { MoreMenu } from "./MoreMenu";
import { Prefs } from "./Prefs";
import { ServicesMenu } from "./ServicesMenu";
import styles from "./SiteHeader.module.css";

/**
 * Top bar, same on every page: mark and name, menu with icons (links open panels), theme and language.
 * "Services" groups Advisory, Representation and B2B for lawyers in a list (D-065).
 * Same useful width as body and footer. On phones (D-033) only Situations and Help stay in the bar;
 * "More" opens a second row with the other items, the three services first, language and theme.
 * On the B2B full pages (`data-lean-page`, D-044) the bar keeps only the author, the way back to B2B and the
 * preferences, so the page belongs to the product; the service pages do the same with "Back to Representation"
 * (D-065). Each way back shows only when the page was opened from its list.
 */
export function SiteHeader({ lang }: { lang: Locale }) {
  const services = [
    { href: pathOf("advisory", lang), label: pick(t.navAdvisory, lang), Icon: ShieldCheck },
    { href: pathOf("representation", lang), label: pick(t.navRepresentation, lang), Icon: Scale },
    { href: pathOf("b2b", lang), label: pick(t.navB2bLawyers, lang), short: pick(t.navB2b, lang), Icon: Handshake },
  ];
  const before = [{ href: pathOf("situations", lang), label: pick(t.navSituations, lang), short: pick(t.navSituations, lang), Icon: Compass }];
  const after = [
    { href: pathOf("readings", lang), label: pick(t.navReadings, lang), short: pick(t.navReadings, lang), Icon: BookOpen, extra: true },
    { href: pathOf("about", lang), label: pick(t.navAbout, lang), short: pick(t.navAbout, lang), Icon: User, extra: true },
    { href: pathOf("help", lang), label: pick(t.navHelp, lang), short: pick(t.navHelpShort, lang), Icon: MessageCircle, primary: true },
  ];
  const extras = [...services.map((s) => ({ ...s, short: s.short ?? s.label })), ...after.filter((i) => i.extra)];
  type Item = { href: string; label: string; short: string; Icon: typeof Compass; primary?: boolean; extra?: boolean };
  const link = ({ href, label, short, Icon, primary, extra }: Item) => (
    <a key={href} href={href} className={`${styles.item} ${primary ? styles.primary : ""} ${extra ? styles.extra : ""}`}>
      <Icon className={styles.icon} aria-hidden="true" strokeWidth={2} />
      <span className={styles.long}>{label}</span>
      <span className={styles.short}>{short}</span>
    </a>
  );
  return (
    <HeaderShell className={styles.header} solidClassName={styles.solid}>
      <div className={`container ${styles.inner}`}>
        <a href={prefix(lang) || "/"} className={styles.brand} aria-label={pick(t.homeLabel, lang)} data-home>
          <Mark size={40} tone="petrol" />
          <span className={styles.name}>
            <b>Rodney Rinaldi</b>
            <small>{pick(t.role, lang)}</small>
          </span>
        </a>
        <nav className={styles.nav} aria-label={pick(t.mainNav, lang)}>
          {before.map(link)}
          <ServicesMenu label={pick(t.navServices, lang)} className={styles.extra}>
            {services.map(({ href, label, Icon }) => (
              <a key={href} href={href} className={styles.serviceItem}>
                <Icon className={styles.icon} aria-hidden="true" strokeWidth={2} />
                {label}
              </a>
            ))}
          </ServicesMenu>
          {after.map(link)}
        </nav>
        <BackToB2b href={pathOf("b2b", lang)} className={`${styles.item} ${styles.primary} ${styles.leanBack}`}>
          <ArrowLeft className={styles.icon} aria-hidden="true" strokeWidth={2} />
          <span>{pick(t.b2bBack, lang)}</span>
        </BackToB2b>
        <BackToB2b from="representation" href={pathOf("representation", lang)} className={`${styles.item} ${styles.primary} ${styles.leanBack}`}>
          <ArrowLeft className={styles.icon} aria-hidden="true" strokeWidth={2} />
          <span>{pick(t.repBack, lang)}</span>
        </BackToB2b>
        <Prefs lang={lang} className={styles.barPrefs} />
        <MoreMenu more={pick(t.navMore, lang)} less={pick(t.navLess, lang)}>
          {extras.map(({ href, short, Icon }) => (
            <a key={href} href={href} className={styles.item}>
              <Icon className={styles.icon} aria-hidden="true" strokeWidth={2} />
              <span>{short}</span>
            </a>
          ))}
          <Prefs lang={lang} />
        </MoreMenu>
      </div>
    </HeaderShell>
  );
}
