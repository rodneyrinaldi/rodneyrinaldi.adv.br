"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { isPanelPath, isPanelView, resolvePath } from "@/lib/routes";
import { PanelChrome } from "./PanelChrome";
import { resolveView } from "./views";
import styles from "./Panel.module.css";

/**
 * Opens panels over the current page (D-007) while keeping real addresses (herdei model).
 *
 * - Clicks on links to panel addresses become history entries (pushState) carrying `panelDepth`.
 * - Close / Esc / veil go back `panelDepth` entries, landing exactly where the visitor was.
 * - The browser Back button walks back through the panel steps.
 * - A visitor who opens a panel address directly gets the full page version instead.
 * - Moves into the B2B pages are inside the site (D-052), so going back finds the page under the panel alive.
 * - A load never navigates by itself (D-053).
 */
type PanelState = { panelDepth?: number; panelBase?: string } | null;
const depthOf = () => Number((window.history.state as PanelState)?.panelDepth ?? 0);

/** The last move inside the site from one address to a page (not a panel): lets "back" links use history. */
let lastMove: { from: string; to: string } | null = null;

/** Whether the visitor reached the current page by a link on `from` (a panel or a page) in this tab. */
export function cameFrom(from: string): boolean {
  return !!lastMove && lastMove.from === from && lastMove.to === window.location.pathname;
}

/** Whether the visitor has moved between pages inside the site since this page was loaded from the server. */
export function movedInside(): boolean {
  return lastMove !== null;
}

/** A panel to open over `base` once the site arrives there (a move inside this tab, D-052). */
let pendingPanel: { path: string; base: string } | null = null;

/** Asks the site to show `path` as a panel over `base` when it arrives there in this tab. */
export function reopenPanel(path: string, base: string) {
  pendingPanel = isPanelPath(path) ? { path, base } : null;
}

export function PanelProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const basePath = useRef<string>(pathname);
  const opener = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  const syncFromHistory = useCallback(() => {
    if (depthOf() > 0) setOpen(window.location.pathname);
    else {
      basePath.current = window.location.pathname;
      setOpen(null);
    }
  }, []);

  // On arriving at a page inside the site: open the panel asked for by the previous page (D-052). Only a
  // move inside this tab can ask (kept in memory, never across a reload), and nothing here ever navigates:
  // a page load can't start a loop (D-053).
  useEffect(() => {
    const here = window.location.pathname;
    const ask = pendingPanel;
    if (ask && ask.base === here) {
      pendingPanel = null;
      basePath.current = here;
      window.history.pushState({ panelDepth: 1, panelBase: here }, "", ask.path);
      setOpen(ask.path);
    }
  }, [pathname]);

  // A full load of a panel address is the full page, even if the browser reloaded a panel step: it stands
  // alone, without the overlay on top (D-053).
  useEffect(() => {
    try {
      window.sessionStorage.removeItem("panel-reopen"); // left by an earlier version
    } catch {
      // No storage: nothing to clean.
    }
    if (depthOf() > 0 && isPanelPath(window.location.pathname)) {
      window.history.replaceState({ ...window.history.state, panelDepth: 0 }, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    syncFromHistory();
  }, [pathname, syncFromHistory]);
  useEffect(() => {
    window.addEventListener("popstate", syncFromHistory);
    return () => window.removeEventListener("popstate", syncFromHistory);
  }, [syncFromHistory]);

  const openPanel = useCallback((path: string) => {
    if (depthOf() === 0) opener.current = document.activeElement as HTMLElement | null;
    window.history.pushState({ panelDepth: depthOf() + 1, panelBase: basePath.current }, "", path);
    setOpen(path);
  }, []);

  const close = useCallback(() => {
    const depth = depthOf();
    if (depth > 0) window.history.go(-depth);
    else setOpen(null);
  }, []);

  // Intercept clicks on panel links (capture phase, before Next.js handles them).
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.hasAttribute("data-no-panel")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // A link to the home page while a panel is open just closes the panel.
      if (anchor.hasAttribute("data-home") && depthOf() > 0 && !isPanelPath(basePath.current)) {
        const target = resolvePath(url.pathname);
        const base = resolvePath(basePath.current);
        if (target && base && target.lang === base.lang) {
          event.preventDefault();
          close();
        }
        return;
      }
      const target = resolvePath(url.pathname);
      if (!target || !isPanelView(target.view)) {
        lastMove = { from: window.location.pathname, to: url.pathname };
        return;
      }
      // Panels open only in the page language; on a full panel page links stay normal pages.
      const base = resolvePath(basePath.current);
      if (!base || base.lang !== target.lang || (depthOf() === 0 && isPanelView(base.view))) return;
      event.preventDefault();
      openPanel(url.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [openPanel, close]);

  // Esc closes; focus goes to the panel title, and back to the opener on close; the page stops scrolling.
  useEffect(() => {
    if (!open) {
      document.documentElement.classList.remove("panel-open");
      opener.current?.focus?.({ preventScroll: true });
      return;
    }
    document.documentElement.classList.add("panel-open");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const body = panelRef.current?.querySelector<HTMLElement>("[data-panel-body]");
    if (body) body.scrollTop = 0;
    panelRef.current?.querySelector<HTMLElement>("#painel-titulo")?.focus({ preventScroll: true });
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const found = open ? resolvePath(open) : null;
  const view = found ? resolveView(found.view, found.lang) : null;

  // The tab shows the open panel; closing restores the page title.
  const pageTitle = useRef<string | null>(null);
  const viewTitle = view?.title;
  useEffect(() => {
    if (viewTitle) {
      pageTitle.current ??= document.title;
      document.title = `${viewTitle} · Rodney Rinaldi`;
    } else if (pageTitle.current) {
      document.title = pageTitle.current;
      pageTitle.current = null;
    }
  }, [viewTitle]);

  return (
    <>
      {children}
      <div className={`${styles.veil} ${view ? styles.veilOn : ""}`} onClick={close} aria-hidden="true" />
      <aside
        ref={panelRef}
        className={`${styles.panel} ${view ? styles.panelOn : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="painel-titulo"
        aria-hidden={view ? undefined : true}
        inert={view ? undefined : true}
      >
        {view && found && <PanelChrome view={view} lang={found.lang} mode="overlay" onClose={close} />}
      </aside>
    </>
  );
}
