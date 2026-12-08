"use client";

import { useEffect, useState, type ReactNode } from "react";

/** The header gets a solid background and a shadow as soon as the page scrolls. */
export function HeaderShell({ className, solidClassName, children }: { className: string; solidClassName: string; children: ReactNode }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={solid ? `${className} ${solidClassName}` : className}>
      {children}
    </header>
  );
}
