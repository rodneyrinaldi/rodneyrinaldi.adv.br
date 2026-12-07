/**
 * Geometric motif in the top right corner of every card (cards you click and cards that only inform).
 * Very light: it only hints. Two or three shapes per card, of different kinds (organic blob, circle,
 * rounded square, triangle, ring), partly overlapping, each with its own transparency.
 * The composition comes from a seed (the card's id), so every card is different and stays the same
 * between visits and between server and browser. While the card is hovered the shapes move clearly, each on its own path; they rest otherwise.
 */
import styles from "./Motif.module.css";

const COLORS = ["#D4956A", "#3A8E9E", "#8FA98F", "#C9A27E", "#1F5C6B"];
const KINDS = ["blob", "circle", "square", "triangle", "ring"] as const;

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

export function Motif({ seed, className }: { seed: string; className?: string }) {
  const rnd = random(seed);
  const count = 2 + Math.floor(rnd() * 2);
  const first = Math.floor(rnd() * KINDS.length);
  const shapes = Array.from({ length: count }, (_, i) => {
    const kind = i === 0 ? "blob" : KINDS[(first + i * 2) % KINDS.length];
    const color = COLORS[Math.floor(rnd() * COLORS.length)];
    const cx = r1(62 + rnd() * 26 - i * 8);
    const cy = r1(40 + rnd() * 24 + i * 6);
    const r = r1((i === 0 ? 30 : 16) + rnd() * 14);
    // Almost transparent (2.5% to 6%); a ring is only a line, so it gets a little more.
    const opacity = Math.round((0.025 + rnd() * 0.035 + (kind === "ring" ? 0.04 : 0)) * 1000) / 1000;
    const rotate = Math.round(rnd() * 90);
    return { kind, color, cx, cy, r, opacity, rotate, path: kind === "blob" ? blobPath(cx, cy, r, rnd) : "" };
  });
  return (
    <svg className={`${styles.motif} ${className ?? ""}`} viewBox="0 0 120 120" aria-hidden="true">
      {shapes.map((s, i) => (
        <g key={i} className={styles.part}>
          {shape(s)}
        </g>
      ))}
    </svg>
  );
}

type Shape = { kind: string; color: string; cx: number; cy: number; r: number; opacity: number; rotate: number; path: string };

function shape(s: Shape) {
  const common = { fill: s.color, fillOpacity: s.opacity, transform: `rotate(${s.rotate} ${s.cx} ${s.cy})` };
  if (s.kind === "blob") return <path d={s.path} {...common} />;
  if (s.kind === "circle") return <circle cx={s.cx} cy={s.cy} r={s.r} {...common} />;
  if (s.kind === "square") return <rect x={s.cx - s.r} y={s.cy - s.r} width={s.r * 2} height={s.r * 2} rx={s.r * 0.45} {...common} />;
  if (s.kind === "triangle")
    return <path d={`M${s.cx} ${r1(s.cy - s.r)}L${r1(s.cx + s.r * 0.95)} ${r1(s.cy + s.r * 0.7)}L${r1(s.cx - s.r * 0.95)} ${r1(s.cy + s.r * 0.7)}Z`} strokeLinejoin="round" {...common} />;
  return <circle cx={s.cx} cy={s.cy} r={s.r} fill="none" stroke={s.color} strokeOpacity={s.opacity} strokeWidth="3" />;
}
