import { pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { site, whatsappUrl } from "@/lib/site";
import { t } from "@/lib/texts";
import styles from "../panel/Panel.module.css";

/** Pages after sending the form without JavaScript (D-015), and the page for addresses that do not exist. */
export function StatusPage({ lang, sent, notFound = false }: { lang: Locale; sent?: boolean; notFound?: boolean }) {
  const title = notFound ? pick(t.notFoundTitle, lang) : sent ? pick(t.fSentTitle, lang) : pick(t.errorPageHeading, lang);
  const text = notFound ? pick(t.notFoundText, lang) : sent ? pick(t.fSentText, lang) : pick(t.errorPageText, lang);
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.pageCard}>
          <div className={styles.body}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.intro}>{text}</p>
            {!sent && !notFound && (
              <p>
                <a href={whatsappUrl(lang)}>WhatsApp</a> · <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </p>
            )}
            <div className="actions">
              {!sent && !notFound && (
                <a className="btn btn-main" href={pathOf("help", lang)}>
                  {pick(t.tryAgain, lang)}
                </a>
              )}
              <a className={notFound || sent ? "btn btn-main" : "btn"} href={pathOf("home", lang)}>
                {pick(t.backHome, lang)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
