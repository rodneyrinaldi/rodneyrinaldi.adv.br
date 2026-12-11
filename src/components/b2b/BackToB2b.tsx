"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { stepsBackToB2b } from "../panel/PanelProvider";

/**
 * "Back to B2B" on the B2B full pages (D-050 to D-054). It shows only when the page was opened from the B2B
 * (its panel or its page) in this tab, and then goes back through the history to where the visitor was,
 * with the page under the panel still alive (D-052). A page opened directly, such as from a post on social
 * media, offers no way back: there is nothing to go back to.
 */
export function BackToB2b({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const pathname = usePathname();
  const [steps, setSteps] = useState(0);
  useEffect(() => setSteps(stepsBackToB2b()), [pathname]);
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
