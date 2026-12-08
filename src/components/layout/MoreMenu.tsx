"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./SiteHeader.module.css";

/**
 * Phones only (D-033): the bar keeps Situations and Help; "More" opens a second row with the rest of the
 * menu, language and theme. It closes when the address changes (a panel opened) or on Escape.
 */
export function MoreMenu({ more, less, children }: { more: string; less: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [seenPath, setSeenPath] = useState(pathname);
  if (pathname !== seenPath) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button type="button" className={`${styles.item} ${styles.moreButton}`} aria-expanded={open} aria-controls="menu-mais" onClick={() => setOpen((v) => !v)}>
        {open ? <X className={styles.icon} aria-hidden="true" strokeWidth={2} /> : <Menu className={styles.icon} aria-hidden="true" strokeWidth={2} />}
        <span>{open ? less : more}</span>
      </button>
      <div id="menu-mais" className={styles.moreRow} hidden={!open}>
        {children}
      </div>
    </>
  );
}
