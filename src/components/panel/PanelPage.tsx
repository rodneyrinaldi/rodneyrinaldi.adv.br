import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import type { View } from "@/lib/routes";
import { PanelChrome } from "./PanelChrome";
import { resolveView } from "./views";
import styles from "./Panel.module.css";

/**
 * Full-page version of a panel (D-007): same content and frame inside the normal page.
 * Used when someone opens a panel address directly (search engine, shared link, no JavaScript).
 */
export function PanelPage({ view, lang }: { view: View; lang: Locale }) {
  const panel = resolveView(view, lang, true);
  if (!panel) notFound();
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.pageCard}>
          <PanelChrome view={panel} lang={lang} mode="page" />
        </div>
      </div>
    </div>
  );
}
