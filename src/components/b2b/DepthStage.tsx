"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Follows the pointer over a stage (D-061): writes --px and --py (from -0.5 to 0.5) and the position of the
 * light (--mx, --my) for the layers to use in CSS. Without JavaScript, on touch screens or with reduced motion
 * nothing is written and every layer stays in its place.
 */
export function DepthStage({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", ((x - r.left) / r.width - 0.5).toFixed(3));
      el.style.setProperty("--py", ((y - r.top) / r.height - 0.5).toFixed(3));
      el.style.setProperty("--mx", `${Math.round(x - r.left)}px`);
      el.style.setProperty("--my", `${Math.round(y - r.top)}px`);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
