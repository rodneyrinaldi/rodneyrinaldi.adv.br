"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./SiteHeader.module.css";

/**
 * Phones only (D-033): the bar keeps Situations and Help; "More" opens a second row with the rest of the
 * menu, language and theme. It closes when one of its links is followed (a panel opens), on the browser's
 * back and forward, or on Escape.
 */
export function MoreMenu({ more, less, children }: { more: string; less: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <>
      <button type="button" className={`${styles.item} ${styles.moreButton}`} aria-expanded={open} aria-controls="menu-mais" onClick={() => setOpen((v) => !v)}>
        {open ? <X className={styles.icon} aria-hidden="true" strokeWidth={2} /> : <Menu className={styles.icon} aria-hidden="true" strokeWidth={2} />}
        <span>{open ? less : more}</span>
      </button>
      <div
        id="menu-mais"
        className={styles.moreRow}
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </div>
    </>
  );
}
