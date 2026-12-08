"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Anonymous visit counting (D-024). Tells the site's own /api/acesso which page or panel was opened and,
 * on a home page, which parts ([data-count-section]) were reached. Sends only the address and the previous
 * site's address; no cookie, no identifier, no third party. Failures are ignored.
 *
 * Panels change the address with pushState, which Next.js reflects in usePathname, so each panel opened
 * counts. Each address counts once per page load: closing a panel (going back) does not count the page
 * under it again.
 */
function send(caminho: string, tipo: "pagina" | "secao", origem = "") {
  const body = JSON.stringify({ caminho, tipo, origem });
  try {
    if (navigator.sendBeacon?.("/api/acesso", new Blob([body], { type: "application/json" }))) return;
    void fetch("/api/acesso", { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true });
  } catch {
    // Counting must never disturb the visitor.
  }
}

export function VisitCounter() {
  const pathname = usePathname();
  const counted = useRef(new Set<string>());

  useEffect(() => {
    if (counted.current.has(pathname)) return;
    // The origin only matters for the first page: after that the visitor came from this site.
    send(pathname, "pagina", counted.current.size === 0 ? document.referrer : "");
    counted.current.add(pathname);
  }, [pathname]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-count-section]");
    if (sections.length === 0 || !("IntersectionObserver" in window)) return;
    const home = pathname;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.countSection;
          const caminho = `${home}#${id}`;
          if (!entry.isIntersecting || !id || counted.current.has(caminho)) continue;
          counted.current.add(caminho);
          observer.unobserve(entry.target);
          send(caminho, "secao");
        }
      },
      // A part counts when it reaches the middle of the screen, whatever its height (a tall part on a phone
      // never shows 40% of itself at once).
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // Sections exist only on the home page; re-run when the base page changes, not when a panel opens.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}
