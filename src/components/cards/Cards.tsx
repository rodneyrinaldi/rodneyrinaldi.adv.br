/**
 * Cards of the home page and the panels: situations, readings (both open panels) and support
 * resources (not clickable: same look and hover, plain pointer).
 */
import { Globe, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { situationById, type AdvisoryProfile, type Reading, type Situation } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { isLive, type Product } from "@/lib/products";
import { pathOf } from "@/lib/routes";
import type { Service } from "@/lib/services";
import { t } from "@/lib/texts";
import { advisoryIcons, productIcons, situationIcons } from "../icons";
import { Motif } from "../Motif";
import styles from "./Cards.module.css";

export function SituationCard({ situation, index, lang }: { situation: Situation; index: number; lang: Locale }) {
  const text = pick(situation.text, lang);
  const Icon = situationIcons[situation.icon];
  return (
    <a className={styles.card} href={pathOf(`situation:${situation.id}`, lang)}>
      <Motif seed={situation.id} className={styles.motif} />
      <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
      <b className={styles.title}>{text.title}</b>
      <small className={styles.foot}>{text.group}</small>
    </a>
  );
}

export function AdvisoryCard({ profile, lang }: { profile: AdvisoryProfile; lang: Locale }) {
  const text = pick(profile.text, lang);
  const Icon = advisoryIcons[profile.icon];
  return (
    <a className={styles.card} href={pathOf(`advisory:${profile.id}`, lang)}>
      <Motif seed={`assessoria-${profile.id}`} className={styles.motif} />
      <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
      <b className={styles.title}>{text.title}</b>
      <small className={styles.foot}>{text.short}</small>
    </a>
  );
}

/** B2B product (D-044, D-045): a published page opens; anything else leads to "coming soon". */
export function ProductCard({ product, lang, plain = false }: { product: Product; lang: Locale; plain?: boolean }) {
  const text = pick(product.text, lang);
  const live = isLive(product);
  const Icon = productIcons[product.icon];
  const inner = (
    <>
      <Motif seed={`b2b-${product.id}`} className={styles.motif} />
      <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
      <b className={styles.title}>{text.name}</b>
      <small className={styles.productText}>{text.short}</small>
      <span className={`${styles.badge} ${live ? styles.badgeLive : styles.badgeSoon}`}>{pick(live ? t.b2bLive : t.b2bSoon, lang)}</span>
    </>
  );
  // On the "coming soon" page the card only informs (plain): it would lead to the page itself.
  if (plain) return <div className={`${styles.card} ${styles.plain}`}>{inner}</div>;
  // A navigation inside the site (D-052): the page under the B2B panel stays alive, so going back reopens
  // the panel over it without reloading anything.
  return (
    <Link className={styles.card} href={pathOf(live ? `product:${product.id}` : "soon", lang)}>
      {inner}
    </Link>
  );
}

/** A service of the Representation panel (D-065); only published services get a card. */
export function ServiceCard({ service, lang }: { service: Service; lang: Locale }) {
  const text = pick(service.text, lang).card;
  return (
    <Link className={styles.card} href={pathOf(`service:${service.id}`, lang)}>
      <Motif seed={`service-${service.id}`} className={styles.motif} />
      <Globe className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
      <b className={styles.title}>{text.name}</b>
      <small className={styles.productText}>{text.short}</small>
    </Link>
  );
}

export function ReadingCard({ reading, index, lang }: { reading: Reading; index: number; lang: Locale }) {
  const text = pick(reading.text, lang);
  const situation = situationById(reading.situation);
  return (
    <a className={`${styles.card} ${styles.reading}`} href={pathOf(`reading:${reading.id}`, lang)}>
      <Motif seed={reading.id} className={styles.motif} />
      {situation && <small className={styles.label}>{pick(situation.text, lang).group}</small>}
      <b className={styles.readingTitle}>{text.title}</b>
      <small className={styles.foot}>{text.summary}</small>
    </a>
  );
}

export function SupportCard({ icon: Icon, title, text, index }: { icon: LucideIcon; title: string; text: string; index: number }) {
  return (
    <li className={`${styles.card} ${styles.support}`}>
      <Motif seed={`support-${index}`} className={`${styles.motif} ${styles.motifSmall}`} />
      <Icon className={styles.icon} aria-hidden="true" strokeWidth={1.8} />
      <b className={styles.supportTitle}>{title}</b>
      {text}
    </li>
  );
}
