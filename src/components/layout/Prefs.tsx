"use client";

import { Globe, Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANGUAGE_NAME, LOCALES, pick, type Locale } from "@/lib/i18n";
import { alternatesOf, resolvePath } from "@/lib/routes";
import { t } from "@/lib/texts";
import { MODE_KEY } from "./theme";
import styles from "./SiteHeader.module.css";

type Mode = "light" | "dark";

const systemMode = (): Mode => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const currentMode = (): Mode => (document.documentElement.dataset.mode as Mode | undefined) ?? systemMode();

/**
 * Theme button and language menu (D-009, D-010).
 * Theme: follows the system until the visitor chooses; the choice is saved in this browser only.
 * Language: links to the same page in the other language.
 * Phones (D-030, D-033): the bar copy hides; the copy in the "More" row shows only the language button,
 * drawn like a menu item, and its menu also carries the theme switch.
 */
export function Prefs({ lang, className }: { lang: Locale; className?: string }) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Show the right icon after hydration, and follow the system while the visitor has not chosen.
  useEffect(() => {
    setMode(currentMode());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!document.documentElement.dataset.mode) setMode(systemMode());
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey, true);
    box.current?.querySelector<HTMLElement>("[aria-checked=true]")?.focus();
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  const toggleMode = () => {
    const next: Mode = currentMode() === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem(MODE_KEY, next);
    } catch {
      /* storage blocked: the choice lasts until the page closes */
    }
    setMode(next);
  };

  const view = resolvePath(pathname)?.view ?? "home";
  const targets = alternatesOf(view);
  const modeLabel = mode === "dark" ? pick(t.modeToLight, lang) : pick(t.modeToDark, lang);

  return (
    <div className={`${styles.prefs} ${className ?? ""}`} ref={box}>
      <button type="button" className={`${styles.pref} ${styles.prefMode}`} onClick={toggleMode} aria-label={modeLabel} title={modeLabel}>
        {mode === "dark" ? <Sun aria-hidden="true" className={styles.prefIcon} /> : <Moon aria-hidden="true" className={styles.prefIcon} />}
      </button>
      <button
        ref={button}
        type="button"
        className={`${styles.pref} ${styles.prefLang}`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={pick(t.language, lang)}
        title={pick(t.language, lang)}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <Globe aria-hidden="true" className={styles.prefIcon} />
        <span className={styles.prefCode}>{lang.toUpperCase()}</span>
      </button>
      {open && (
        <div className={styles.langs} role="menu">
          {LOCALES.map((l) => (
            <a key={l} role="menuitemradio" aria-checked={l === lang} href={targets[l]} hrefLang={l} lang={l} data-no-panel className={styles.lang}>
              {LANGUAGE_NAME[l]}
            </a>
          ))}
          <button
            type="button"
            role="menuitem"
            className={`${styles.lang} ${styles.menuMode}`}
            onClick={() => {
              toggleMode();
              setOpen(false);
            }}
          >
            {mode === "dark" ? <Sun aria-hidden="true" className={styles.prefIcon} /> : <Moon aria-hidden="true" className={styles.prefIcon} />}
            {modeLabel}
          </button>
        </div>
      )}
    </div>
  );
}
