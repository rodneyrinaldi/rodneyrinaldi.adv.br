import { ArrowLeft, BookOpen, Compass, Handshake, MessageCircle, ShieldCheck, User } from "lucide-react";
import { pick, prefix, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { t } from "@/lib/texts";
import { BackToB2b } from "../b2b/BackToB2b";
import { Mark } from "../Brand";
import { HeaderShell } from "./HeaderShell";
import { MoreMenu } from "./MoreMenu";
import { Prefs } from "./Prefs";
import styles from "./SiteHeader.module.css";

/**
 * Top bar, same on every page: mark and name, menu with icons (links open panels), theme and language.
 * Same useful width as body and footer. On phones (D-033) only Situations and Help stay in the bar;
 * "More" opens a second row with the other items, language and theme.
 * On the B2B full pages (`data-lean-page`, D-044) the bar keeps only the author, the way back to B2B and the
 * preferences, so the page belongs to the product.
 */
export function SiteHeader({ lang }: { lang: Locale }) {
  const items = [
    { href: pathOf("situations", lang), label: pick(t.navSituations, lang), short: pick(t.navSituations, lang), Icon: Compass },
    { href: pathOf("advisory", lang), label: pick(t.navAdvisory, lang), short: pick(t.navAdvisory, lang), Icon: ShieldCheck, extra: true },
    { href: pathOf("b2b", lang), label: pick(t.navB2b, lang), short: pick(t.navB2b, lang), Icon: Handshake, extra: true },
    { href: pathOf("readings", lang), label: pick(t.navReadings, lang), short: pick(t.navReadings, lang), Icon: BookOpen, extra: true },
    { href: pathOf("about", lang), label: pick(t.navAbout, lang), short: pick(t.navAbout, lang), Icon: User, extra: true },
    { href: pathOf("help", lang), label: pick(t.navHelp, lang), short: pick(t.navHelpShort, lang), Icon: MessageCircle, primary: true },
  ];
  const extras = items.filter((i) => i.extra);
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
          {items.map(({ href, label, short, Icon, primary, extra }) => (
            <a key={href} href={href} className={`${styles.item} ${primary ? styles.primary : ""} ${extra ? styles.extra : ""}`}>
              <Icon className={styles.icon} aria-hidden="true" strokeWidth={2} />
              <span className={styles.long}>{label}</span>
              <span className={styles.short}>{short}</span>
            </a>
          ))}
        </nav>
        <BackToB2b href={pathOf("b2b", lang)} className={`${styles.item} ${styles.primary} ${styles.leanBack}`}>
          <ArrowLeft className={styles.icon} aria-hidden="true" strokeWidth={2} />
          <span>{pick(t.b2bBack, lang)}</span>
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
