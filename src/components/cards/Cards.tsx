/**
 * Cards of the home page and the panels: situations, readings (both open panels) and support
 * resources (not clickable: same look and hover, plain pointer).
 */
import type { LucideIcon } from "lucide-react";
import { situationById, type AdvisoryProfile, type Reading, type Situation } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { advisoryIcons, situationIcons } from "../icons";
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
