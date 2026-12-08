import { advisoryProfiles } from "@/lib/content";
import { advisoryIcons } from "../icons";
import styles from "./Home.module.css";

/**
 * Advisory picture (D-036), a sibling of the Orbit: at the center a group of people, wrapped by the ring
 * that says "advogado". Each working profile is a node tied to the ring by a line, and a pulse keeps going
 * back and forth on it (the direct channel). Around everything, twelve marks are the months of the year
 * and one light walks over them: the service is monthly and continuous. Decorative.
 */
const C = 260;
const at = (r: number, deg: number) => ({ x: +(C + r * Math.cos((deg * Math.PI) / 180)).toFixed(1), y: +(C + r * Math.sin((deg * Math.PI) / 180)).toFixed(1) });
const NODE_R = 168;
const NODES = advisoryProfiles.map((p, i) => {
  const deg = -90 + 22.5 + (i * 360) / advisoryProfiles.length;
  return { id: p.id, Icon: advisoryIcons[p.icon], deg, ...at(NODE_R, deg), from: at(96, deg), to: at(NODE_R - 28, deg) };
});
const MONTHS = Array.from({ length: 12 }, (_, i) => at(236, -90 + i * 30));
const CROWD = [{ x: C, y: C - 2, r: 9 }, ...[0, 1, 2, 3, 4].map((i) => ({ ...at(22, -90 + i * 72), r: 6 }))];
const CROWD_COLORS = ["var(--terracotta)", "var(--rail)", "var(--label)"];
/** Length of the ring text path (radius 62), slightly short so the last separator does not touch the first word. */
const GUARD_LENGTH = Math.floor(2 * Math.PI * 62) - 4;

export function AdvisoryNet({ me }: { me: string }) {
  return (
    <div className={styles.net} aria-hidden="true">
      <svg viewBox="0 0 520 520">
        <circle cx={C} cy={C} r="236" fill="none" className={styles.orbitLine} />
        {MONTHS.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.5" className={styles.netMonth} />
        ))}
        <g className={`${styles.spin} ${styles.spinMonth}`}>
          <circle cx={C} cy={C - 236} r="8" className={styles.netMonthMark} />
        </g>
        <circle cx={C} cy={C} r={NODE_R} fill="none" className={styles.orbitLine} strokeDasharray="3 8" />

        {NODES.map((n, i) => (
          <g key={n.id}>
            <line x1={n.from.x} y1={n.from.y} x2={n.to.x} y2={n.to.y} className={styles.netLine} />
            <line x1={n.from.x} y1={n.from.y} x2={n.to.x} y2={n.to.y} className={styles.netPulse} style={{ animationDelay: `${-i * 0.7}s` }} />
          </g>
        ))}
        {NODES.map((n, i) => (
          <g key={n.id} className={styles.netNode} style={{ animationDelay: `${-i * 0.9}s` }}>
            <circle cx={n.x} cy={n.y} r="26" className={styles.netNodeBg} />
            <n.Icon x={n.x - 12} y={n.y - 12} width={24} height={24} strokeWidth={1.8} className={styles.netIcon} />
          </g>
        ))}

        <circle cx={C} cy={C} r="88" fill="none" className={styles.orbitGuardHalo} />
        <circle cx={C} cy={C} r="66" fill="none" className={styles.orbitGuard} strokeWidth="30" />
        <g className={`${styles.spin} ${styles.spinGuard}`}>
          <path id="advisory-guard-path" d="M 260 260 m -62 0 a 62 62 0 1 1 124 0 a 62 62 0 1 1 -124 0" fill="none" />
          <text className={styles.orbitGuardText}>
            <textPath href="#advisory-guard-path" textLength={GUARD_LENGTH} lengthAdjust="spacing">
              {Array.from({ length: 3 }, () => `${me.toUpperCase()} · `).join("")}
            </textPath>
          </text>
        </g>
        <circle cx={C} cy={C} r="46" className={styles.orbitCore} />
        <g className={styles.crowd}>
          {CROWD.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={CROWD_COLORS[i % 3]} />
          ))}
        </g>
      </svg>
    </div>
  );
}
