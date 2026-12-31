/* eslint-disable @next/next/no-img-element */
import { site } from "@/lib/site";
import styles from "../home/Home.module.css";

/**
 * The author's photo (docs/perfil.png, cropped into public/brand). Round on the home page (D-066), like
 * the avatar in the bio. Short video stays a later decision (D-005).
 */
export function PhotoFrame({ className }: { className?: string }) {
  return (
    <div className={`${styles.frame} ${className ?? ""}`}>
      <img src="/brand/perfil-retrato.webp" width={960} height={1200} alt={site.author.name} loading="lazy" decoding="async" />
    </div>
  );
}

export function Avatar({ className }: { className?: string }) {
  return <img src="/brand/perfil-avatar.webp" width={256} height={256} alt="" className={className} decoding="async" />;
}
