import styles from "./Home.module.css";

/** "Você e eu" at the center, with the support resources orbiting slowly around (D-004). Decorative. */
const ring = (r: number, n: number) => Array.from({ length: n }, (_, i) => ({ x: +(260 + r * Math.cos((i / n) * Math.PI * 2)).toFixed(1), y: +(260 + r * Math.sin((i / n) * Math.PI * 2)).toFixed(1) }));
const INNER = ring(170, 6);
const OUTER = ring(236, 9);
const INNER_COLORS = ["#D4956A", "#3A8E9E", "#8FA98F"];

export function Orbit({ you, me }: { you: string; me: string }) {
  return (
    <div className={styles.orbit} aria-hidden="true">
      <svg viewBox="0 0 520 520">
        <circle cx="260" cy="260" r="236" fill="none" className={styles.orbitLine} />
        <circle cx="260" cy="260" r="170" fill="none" className={styles.orbitLine} strokeDasharray="3 8" />
        <circle cx="260" cy="260" r="104" fill="none" className={styles.orbitLine} />
        <g className={styles.spin}>
          {INNER.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="11" fill={INNER_COLORS[i % 3]} />
          ))}
        </g>
        <g className={`${styles.spin} ${styles.spinBack}`}>
          {OUTER.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="5" className={i % 2 ? styles.orbitDotB : styles.orbitDotA} />
          ))}
        </g>
        <circle cx="260" cy="260" r="62" fill="#1F5C6B" />
        <circle cx="260" cy="260" r="62" fill="none" stroke="#D4956A" strokeWidth="2" />
        <text x="260" y="254" textAnchor="middle" className={styles.orbitYou}>
          {you}
        </text>
        <text x="260" y="276" textAnchor="middle" className={styles.orbitMe}>
          {me}
        </text>
      </svg>
    </div>
  );
}
