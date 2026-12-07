/**
 * Geometric motif in the top right corner of every card (cards you click and cards that only inform).
 * Very light: it only hints. The composition comes from the card's id (lib/motif.ts). While the card is
 * hovered the shapes move clearly, each on its own path; they rest otherwise.
 */
import { motifShapes, type MotifShape } from "@/lib/motif";
import styles from "./Motif.module.css";

export function Motif({ seed, className }: { seed: string; className?: string }) {
  return (
    <svg className={`${styles.motif} ${className ?? ""}`} viewBox="0 0 120 120" aria-hidden="true">
      {motifShapes(seed).map((s, i) => (
        <g key={i} className={styles.part}>
          {shape(s)}
        </g>
      ))}
    </svg>
  );
}

function shape(s: MotifShape) {
  const common = { fill: s.color, fillOpacity: s.opacity, transform: `rotate(${s.rotate} ${s.cx} ${s.cy})` };
  if (s.kind === "blob") return <path d={s.path} {...common} />;
  if (s.kind === "circle") return <circle cx={s.cx} cy={s.cy} r={s.r} {...common} />;
  if (s.kind === "square") return <rect x={s.cx - s.r} y={s.cy - s.r} width={s.r * 2} height={s.r * 2} rx={s.r * 0.45} {...common} />;
  if (s.kind === "triangle") return <path d={s.path} strokeLinejoin="round" {...common} />;
  return <circle cx={s.cx} cy={s.cy} r={s.r} fill="none" stroke={s.color} strokeOpacity={s.opacity} strokeWidth="3" />;
}
