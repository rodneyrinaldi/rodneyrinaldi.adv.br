"use client";

import { useEffect, useRef } from "react";
import styles from "./Home.module.css";

/**
 * Opening scene (D-008): sky, sun, three hills and a dotted path with a dot travelling to the light.
 * Layers move with the pointer and the scroll; a soft light follows the pointer (lighter at night,
 * darker at dawn: --pointer-light). Colors come from tokens, so the scene follows the theme.
 * Without JavaScript or with reduced motion, everything stays still and complete.
 */

// Stars: fixed seeded positions, identical on server and browser.
const STARS = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 70 }, () => ({ cx: Math.round(rnd() * 1600), cy: Math.round(rnd() * 480), r: +(rnd() * 1.6 + 0.4).toFixed(1), o: +(rnd() * 0.8 + 0.2).toFixed(2) }));
})();

export function HeroScene({ hostId }: { hostId: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = document.getElementById(hostId);
    const scene = svg.current;
    if (!host || !scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scene.querySelector("animateMotion")?.remove();
      scene.querySelector("#hero-dot")?.setAttribute("transform", "translate(1130 540)");
      return;
    }
    const layers = Array.from(scene.querySelectorAll<SVGGElement>("[data-depth]"));
    let px = 0;
    let py = 0;
    let sy = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      for (const layer of layers) {
        const d = Number(layer.dataset.depth);
        layer.style.transform = `translate(${(-px * d).toFixed(1)}px, ${(-py * d * 0.6 + sy * d * 0.012).toFixed(1)}px)`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      light.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
      light.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
      schedule();
    };
    const onScroll = () => {
      if (window.scrollY > window.innerHeight) return;
      sy = window.scrollY;
      schedule();
    };
    host.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      host.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [hostId]);

  return (
    <>
      <div className={styles.scene} aria-hidden="true">
        <svg ref={svg} viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={styles.skyTop} />
              <stop offset="1" className={styles.skyBottom} />
            </linearGradient>
            <radialGradient id="hero-sun" cx=".5" cy=".5" r=".5">
              <stop offset="0" stopColor="#F2C29A" />
              <stop offset=".55" stopColor="#D4956A" />
              <stop offset="1" stopColor="#A9643E" />
            </radialGradient>
            <radialGradient id="hero-halo" cx=".5" cy=".5" r=".5">
              <stop offset="0" className={styles.halo} />
              <stop offset="1" stopColor="#D4956A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hero-h1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={styles.hill1Top} />
              <stop offset="1" className={styles.hill1Bottom} />
            </linearGradient>
            <linearGradient id="hero-h2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={styles.hill2Top} />
              <stop offset="1" className={styles.hill2Bottom} />
            </linearGradient>
            <linearGradient id="hero-h3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={styles.hill3Top} />
              <stop offset="1" className={styles.hill3Bottom} />
            </linearGradient>
          </defs>
          <rect width="1600" height="1000" fill="url(#hero-sky)" />
          <g data-depth="6" className={styles.layer}>
            <g className={styles.stars}>
              {STARS.map((s, i) => (
                <circle key={i} cx={s.cx} cy={s.cy} r={s.r} opacity={s.o} />
              ))}
            </g>
          </g>
          <g data-depth="10" className={styles.layer}>
            <circle cx="1130" cy="390" r="330" fill="url(#hero-halo)" />
            <circle cx="1130" cy="390" r="150" fill="url(#hero-sun)" />
            <circle cx="1130" cy="390" r="200" fill="none" className={styles.ring} />
            <circle cx="1130" cy="390" r="262" fill="none" className={styles.ring} strokeDasharray="2 10" />
          </g>
          <g data-depth="18" className={styles.layer}>
            <path d="M0 640 C220 560 420 600 640 560 S1040 470 1260 540 S1520 560 1600 520 V1000 H0Z" fill="url(#hero-h1)" />
            <path d="M0 640 C220 560 420 600 640 560 S1040 470 1260 540 S1520 560 1600 520" fill="none" className={styles.edge1} />
          </g>
          <g data-depth="28" className={styles.layer}>
            <path d="M0 740 C260 670 520 720 760 680 S1180 610 1400 690 S1560 700 1600 680 V1000 H0Z" fill="url(#hero-h2)" />
            <path d="M0 740 C260 670 520 720 760 680 S1180 610 1400 690 S1560 700 1600 680" fill="none" className={styles.edge2} />
          </g>
          <g data-depth="44" className={styles.layer}>
            <path d="M0 850 C300 790 600 840 880 800 S1380 760 1600 800 V1000 H0Z" fill="url(#hero-h3)" />
            <path id="hero-way" d="M640 1000 C700 900 820 860 900 800 S1040 700 1060 640 S1100 560 1130 540" fill="none" className={styles.way} strokeWidth="2.2" strokeDasharray="1 9" strokeLinecap="round" />
            <circle id="hero-dot" r="7" className={styles.dot}>
              <animateMotion dur="9s" repeatCount="indefinite">
                <mpath href="#hero-way" />
              </animateMotion>
            </circle>
          </g>
        </svg>
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <div ref={light} className={styles.pointerLight} aria-hidden="true" />
    </>
  );
}
