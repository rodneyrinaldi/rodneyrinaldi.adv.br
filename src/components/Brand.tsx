/**
 * The author's brand (docs/logo.png, docs/logo-text-advogado.svg).
 * Mark: the red "rr" seal, as an image; the top bar uses the same seal in petrol (D-037). Lockup: "rodney rinaldi" over "ADVOGADO", rebuilt as text in the
 * site font and the theme color, because the original SVG depends on Windows fonts and is black only.
 */
import styles from "./Brand.module.css";

export function Mark({ size = 40, className, tone = "red" }: { size?: number; className?: string; tone?: "red" | "petrol" }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={tone === "petrol" ? "/brand/mark-petrol.png" : "/brand/mark.png"} width={size} height={size} alt="" className={`${styles.mark} ${tone === "petrol" ? styles.petrol : ""} ${className ?? ""}`} decoding="async" />;
}

export function Lockup({ role, className }: { role: string; className?: string }) {
  return (
    <span className={`${styles.lockup} ${className ?? ""}`}>
      <span className={styles.words}>
        <span className={styles.name}>rodney rinaldi</span>
        <span className={styles.role}>{role}</span>
      </span>
      <Mark size={34} />
    </span>
  );
}
