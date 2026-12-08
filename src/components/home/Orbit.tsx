import styles from "./Home.module.css";

/**
 * "Você" at the center, wrapped by a ring that says "advogado": to reach the client, things pass through
 * me first (D-029). The support resources orbit slowly around (D-004). Decorative.
 */
const ring = (r: number, n: number) => Array.from({ length: n }, (_, i) => ({ x: +(260 + r * Math.cos((i / n) * Math.PI * 2)).toFixed(1), y: +(260 + r * Math.sin((i / n) * Math.PI * 2)).toFixed(1) }));
const INNER = ring(170, 6);
const OUTER = ring(236, 9);
const INNER_COLORS = ["#D4956A", "#3A8E9E", "#8FA98F"];
/** Length of the ring text path (radius 62), slightly short so the last separator does not touch the first word. */
const GUARD_LENGTH = Math.floor(2 * Math.PI * 62) - 4;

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
        <circle cx="260" cy="260" r="88" fill="none" className={styles.orbitGuardHalo} />
        <circle cx="260" cy="260" r="66" fill="none" className={styles.orbitGuard} strokeWidth="30" />
        <g className={`${styles.spin} ${styles.spinGuard}`}>
          <path id="orbit-guard-path" d="M 260 260 m -62 0 a 62 62 0 1 1 124 0 a 62 62 0 1 1 -124 0" fill="none" />
          <text className={styles.orbitGuardText}>
            <textPath href="#orbit-guard-path" textLength={GUARD_LENGTH} lengthAdjust="spacing">
              {Array.from({ length: 3 }, () => `${me.toUpperCase()} · `).join("")}
            </textPath>
          </text>
        </g>
        <circle cx="260" cy="260" r="46" className={styles.orbitCore} />
        <text x="260" y="266" textAnchor="middle" className={styles.orbitYou}>
          {you}
        </text>
      </svg>
    </div>
  );
}
