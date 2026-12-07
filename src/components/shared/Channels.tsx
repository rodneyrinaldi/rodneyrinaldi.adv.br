import { Mail, MessageCircle, Phone } from "lucide-react";
import { pick, type Locale } from "@/lib/i18n";
import { phoneDisplay, site, whatsappUrl } from "@/lib/site";
import { t } from "@/lib/texts";
import { Motif } from "../Motif";
import styles from "./Channels.module.css";

/** WhatsApp, e-mail and phone (D-011, herdei model). Three columns on the home, one in the panel. */
export function Channels({ lang, stacked = false }: { lang: Locale; stacked?: boolean }) {
  const phone = phoneDisplay(lang);
  return (
    <div className={stacked ? `${styles.ways} ${styles.stacked}` : styles.ways}>
      <a className={styles.way} href={whatsappUrl(lang)} target="_blank" rel="noopener">
        <Motif seed="channel-whatsapp" className={styles.motif} />
        <MessageCircle className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
        <span>
          <b>{pick(t.waTitle, lang)}</b>
          {phone}
          <br />
          {pick(t.waSub, lang)}
        </span>
      </a>
      <a className={styles.way} href={`mailto:${site.contact.email}`}>
        <Motif seed="channel-email" className={styles.motif} />
        <Mail className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
        <span>
          <b>{pick(t.mailTitle, lang)}</b>
          {site.contact.email}
        </span>
      </a>
      <a className={styles.way} href={`tel:${site.contact.phoneE164}`}>
        <Motif seed="channel-phone" className={styles.motif} />
        <Phone className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
        <span>
          <b>{pick(t.callTitle, lang)}</b>
          {phone}
          <br />
          {pick(t.callSub, lang)}
        </span>
      </a>
    </div>
  );
}
