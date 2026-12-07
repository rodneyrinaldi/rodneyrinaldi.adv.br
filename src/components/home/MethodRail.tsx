"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Home.module.css";

/**
 * "Como eu trabalho": the rail between the four steps fills as the section scrolls into view
 * (--prog from 0 to 1). Text never depends on it: without JavaScript or with reduced motion the rail is full.
 */
export function MethodRail({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--prog", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const v = window.innerHeight;
      const p = Math.min(1, Math.max(0, (v * 0.85 - r.top) / (r.height + v * 0.3)));
      el.style.setProperty("--prog", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={box} className={styles.route}>
      <div className={styles.rail} aria-hidden="true">
        <i />
        <b />
      </div>
      {children}
    </div>
  );
}
