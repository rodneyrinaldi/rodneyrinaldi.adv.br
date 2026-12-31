"use client";

import { Briefcase, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./SiteHeader.module.css";

/**
 * "Services" in the top bar (D-065): a button that opens the list of Advisory, Representation and B2B for
 * lawyers. It closes on a click outside, on Escape (focus back on the button), when one of its links is
 * followed and on the browser's back and forward. Hidden on phones, where the three items sit in "More".
 */
export function ServicesMenu({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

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
    const close = () => setOpen(false);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("popstate", close);
    box.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <div ref={box} className={`${styles.servicesMenu} ${className ?? ""}`}>
      <button
        ref={button}
        type="button"
        className={styles.item}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="menu-servicos"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <Briefcase className={styles.icon} aria-hidden="true" strokeWidth={2} />
        <span>{label}</span>
        <ChevronDown className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} aria-hidden="true" strokeWidth={2} />
      </button>
      <div
        id="menu-servicos"
        className={styles.servicesList}
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </div>
    </div>
  );
}
