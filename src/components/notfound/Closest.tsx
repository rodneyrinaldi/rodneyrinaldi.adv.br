"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./NotFound.module.css";

/** `words` come already lowercased and without accents. */
export type Candidate = { href: string; title: string; words: string[] };

/** "herança", "Heranca" and "HERANÇA" are the same word. */
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** How much an address typed looks like a page: whole words count double, a shared beginning counts once. */
function score(typed: string[], words: string[]): number {
  let total = 0;
  for (const w of typed) {
    if (words.includes(w)) total += 2;
    else if (w.length >= 4 && words.some((x) => x.length >= 4 && (x.startsWith(w) || w.startsWith(x) || x.startsWith(w.slice(0, 5))))) total += 1;
  }
  return total;
}

/**
 * Up to three real pages closest to the address that was not found (D-025), worked out in the browser from
 * the address itself. Shows nothing when nothing looks alike.
 */
export function Closest({ lang, heading, candidates }: { lang: string; heading: string; candidates: Candidate[] }) {
  const [found, setFound] = useState<Candidate[]>([]);

  useEffect(() => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const urlLang = parts[0] === "en" || parts[0] === "es" ? parts[0] : "pt";
    if (urlLang !== lang) return;
    const typed = normalize(decodeURIComponent(parts.join(" ")))
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3 && w !== "en" && w !== "es");
    if (typed.length === 0) return;
    const best = candidates
      .map((c) => ({ c, s: score(typed, c.words) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 3)
      .map((x) => x.c);
    setFound(best);
  }, [lang, candidates]);

  if (found.length === 0) return null;
  return (
    <section className={styles.closest}>
      <h2>{heading}</h2>
      <ul>
        {found.map((c) => (
          <li key={c.href}>
            <a href={c.href}>
              {c.title} <ArrowRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
