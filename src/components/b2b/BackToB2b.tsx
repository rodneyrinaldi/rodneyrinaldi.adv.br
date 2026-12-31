"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { stepsBackTo, type TrailStart } from "../panel/PanelProvider";

/**
 * "Back to B2B" on the B2B full pages (D-050 to D-054), and "Back to Representation" on the service pages
 * (D-065, `from="representation"`). It shows only when the page was opened from that list (its panel or its
 * page) in this tab, and then goes back through the history to where the visitor was,
 * with the page under the panel still alive (D-052). A page opened directly, such as from a post on social
 * media, offers no way back: there is nothing to go back to.
 */
export function BackToB2b({ href, className, children, from = "b2b" }: { href: string; className?: string; children: ReactNode; from?: TrailStart }) {
  const pathname = usePathname();
  const [steps, setSteps] = useState(0);
  useEffect(() => setSteps(stepsBackTo(from)), [pathname, from]);
  if (!steps) return null;
  return (
    <a
      href={href}
      className={className}
      data-no-panel
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        window.history.go(-steps);
      }}
    >
      {children}
    </a>
  );
}
