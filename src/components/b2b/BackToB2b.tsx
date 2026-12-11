"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { pathOf, resolvePath } from "@/lib/routes";
import { cameFrom, movedInside, reopenPanel } from "../panel/PanelProvider";

/**
 * "Back to B2B" on the B2B full pages (D-050 to D-052). B2B opens as a full page only when its address is
 * typed or opened directly; from here it comes back where the visitor was, without reloading:
 * - from the B2B panel or the B2B page, by the browser history (the page under the panel is still alive);
 * - arriving from outside (a link on social media), to the home page with the B2B panel over it.
 */
export function BackToB2b({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();
  return (
    <a
      href={href}
      className={className}
      data-no-panel
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const target = new URL(href, window.location.href).pathname;
        let referrer = "";
        try {
          const from = document.referrer ? new URL(document.referrer) : null;
          if (from && from.origin === window.location.origin) referrer = from.pathname;
        } catch {
          referrer = "";
        }
        if (cameFrom(target) || (!movedInside() && referrer === target && window.history.length > 1)) {
          window.history.back();
          return;
        }
        const home = pathOf("home", resolvePath(target)?.lang ?? "pt");
        reopenPanel(target, home);
        router.push(home);
      }}
    >
      {children}
    </a>
  );
}
