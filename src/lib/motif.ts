/**
 * Composition of the geometric motifs (D-020): two or three shapes of different kinds (organic blob,
 * circle, rounded square, triangle, ring), partly overlapping, each with its own transparency.
 * It comes from a seed (the card's id), so it never changes between visits, server and browser.
 * Used by the cards (components/Motif.tsx) and by the share images (app/og).
 */
export const MOTIF_COLORS = ["#D4956A", "#3A8E9E", "#8FA98F", "#C9A27E", "#1F5C6B"];
const KINDS = ["blob", "circle", "square", "triangle", "ring"] as const;

export type MotifShape = {
  kind: (typeof KINDS)[number];
  color: string;
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  rotate: number;
  /** SVG path for blob and triangle; empty for the others. */
  path: string;
};

function random(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Closed organic shape: points around a circle with uneven radii, joined by smooth curves. */
function blobPath(cx: number, cy: number, r: number, rnd: () => number): string {
  const n = 5 + Math.floor(rnd() * 3);
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.4;
    const d = r * (0.72 + rnd() * 0.42);
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
  });
  const mid = (i: number) => {
    const [x1, y1] = pts[i % n];
    const [x2, y2] = pts[(i + 1) % n];
    return [(x1 + x2) / 2, (y1 + y2) / 2];
  };
  let d = `M${r1(mid(0)[0])} ${r1(mid(0)[1])}`;
  for (let i = 1; i <= n; i++) {
    const [x, y] = pts[i % n];
    const [mx, my] = mid(i);
    d += `Q${r1(x)} ${r1(y)} ${r1(mx)} ${r1(my)}`;
  }
  return `${d}Z`;
}

function trianglePath(cx: number, cy: number, r: number): string {
  return `M${cx} ${r1(cy - r)}L${r1(cx + r * 0.95)} ${r1(cy + r * 0.7)}L${r1(cx - r * 0.95)} ${r1(cy + r * 0.7)}Z`;
}

/** Shapes of a motif in a 120 x 120 box. */
export function motifShapes(seed: string): MotifShape[] {
  const rnd = random(seed);
  const count = 2 + Math.floor(rnd() * 2);
  const first = Math.floor(rnd() * KINDS.length);
  return Array.from({ length: count }, (_, i) => {
    const kind = i === 0 ? "blob" : KINDS[(first + i * 2) % KINDS.length];
    const color = MOTIF_COLORS[Math.floor(rnd() * MOTIF_COLORS.length)];
    const cx = r1(62 + rnd() * 26 - i * 8);
    const cy = r1(40 + rnd() * 24 + i * 6);
    const r = r1((i === 0 ? 30 : 16) + rnd() * 14);
    // Almost transparent (2.5% to 6%); a ring is only a line, so it gets a little more.
    const opacity = Math.round((0.025 + rnd() * 0.035 + (kind === "ring" ? 0.04 : 0)) * 1000) / 1000;
    const rotate = Math.round(rnd() * 90);
    const path = kind === "blob" ? blobPath(cx, cy, r, rnd) : kind === "triangle" ? trianglePath(cx, cy, r) : "";
    return { kind, color, cx, cy, r, opacity, rotate, path };
  });
}

/**
 * The motif as a standalone SVG document (share images, which cannot use CSS).
 * `strength` multiplies the opacities: a thumbnail is seen small and needs the shapes visible.
 */
export function motifSvg(seed: string, strength = 1): string {
  const parts = motifShapes(seed).map((s) => {
    const o = Math.min(1, Math.round(s.opacity * strength * 1000) / 1000);
    const turn = `transform="rotate(${s.rotate} ${s.cx} ${s.cy})"`;
    const fill = `fill="${s.color}" fill-opacity="${o}" ${turn}`;
    if (s.kind === "blob" || s.kind === "triangle") return `<path d="${s.path}" stroke-linejoin="round" ${fill}/>`;
    if (s.kind === "circle") return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" ${fill}/>`;
    if (s.kind === "square")
      return `<rect x="${r1(s.cx - s.r)}" y="${r1(s.cy - s.r)}" width="${r1(s.r * 2)}" height="${r1(s.r * 2)}" rx="${r1(s.r * 0.45)}" ${fill}/>`;
    return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="none" stroke="${s.color}" stroke-opacity="${o}" stroke-width="3"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${parts.join("")}</svg>`;
}
