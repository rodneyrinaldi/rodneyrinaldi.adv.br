import { ArrowRight, Calculator, Ear, FileSearch, Globe2, Handshake, Landmark, MapPin, Route, Scale, Stamp, User, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReadingCard, SituationCard, SupportCard } from "@/components/cards/Cards";
import { HeroScene } from "@/components/home/HeroScene";
import { MethodRail } from "@/components/home/MethodRail";
import { Orbit } from "@/components/home/Orbit";
import { Channels } from "@/components/shared/Channels";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import styles from "@/components/home/Home.module.css";
import { advisoryIcons } from "@/components/icons";
import { Motif } from "@/components/Motif";
import { HOME_READINGS, advisoryProfiles, readings, situations } from "@/lib/content";
import { isLocale, pick } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/texts";

const STEP_ICONS = [Ear, FileSearch, Handshake, Route];
const SUPPORT_ICONS = [Scale, Calculator, Landmark, Stamp, MapPin, Globe2];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const meta = pageMetadata("home", lang, pick(t.homeTitle, lang), pick(t.homeDescription, lang));
  return { ...meta, title: { absolute: pick(t.homeTitle, lang) } };
}

/** Home (D-006): the person first. Opening scene, situations, advisory (D-032), method, support, me, readings, how can I help. */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <section className={styles.hero} id="topo" data-count-section="topo">
        <HeroScene hostId="topo" />
        <div className={`container ${styles.heroInner}`}>
          <h1 className={styles.heroTitle}>
            {pick(t.heroTitleA, lang)}
            <strong>{pick(t.heroTitleB, lang)}</strong>
            {pick(t.heroTitleC, lang)}
          </h1>
          <p className={`lead ${styles.heroLead}`}>{pick(t.heroLead, lang)}</p>
          <div className="actions">
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.heroCta, lang)} <ArrowRight aria-hidden="true" />
            </a>
            <a className="btn" href="#situacoes" data-no-panel>
              {pick(t.navSituations, lang)}
            </a>
          </div>
        </div>
        <div className={styles.cue} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className="band" id="situacoes" data-count-section="situacoes">
        <div className="container">
          <div className={styles.head}>
            <h2>{pick(t.situationsTitle, lang)}</h2>
            <p className="lead">{pick(t.situationsLead, lang)}</p>
          </div>
          <div className={styles.cards}>
            {situations.map((s, i) => (
              <SituationCard key={s.id} situation={s} index={i} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className={`band ${styles.advisory}`} id="assessoria" data-count-section="assessoria">
        <Motif seed="assessoria" strength={2} className={styles.advisoryMotif} />
        <div className={`container ${styles.advisoryGrid}`}>
          <div>
            <p className={styles.advisoryEyebrow}>{pick(t.advEyebrow, lang)}</p>
            <h2>{pick(t.advTitle, lang)}</h2>
            <p className={`lead ${styles.sectionLead}`}>{pick(t.advLead, lang)}</p>
            <div className={styles.modes}>
              <div className={styles.mode}>
                <User aria-hidden="true" className={styles.modeIcon} />
                <b>{pick(t.advIndividual, lang)}</b>
                <span>{pick(t.advIndividualText, lang)}</span>
              </div>
              <div className={styles.mode}>
                <Users aria-hidden="true" className={styles.modeIcon} />
                <b>{pick(t.advGroup, lang)}</b>
                <span>{pick(t.advGroupText, lang)}</span>
              </div>
            </div>
            <p className={styles.advisoryNote}>{pick(t.advGroupRule, lang)}</p>
            <div className={`actions ${styles.helpActions}`}>
              <a className="btn btn-main" href={pathOf("advisory", lang)}>
                {pick(t.advCta, lang)} <ArrowRight aria-hidden="true" />
              </a>
              <a className="btn" href={pathOf("help", lang)}>
                {pick(t.advTalk, lang)}
              </a>
            </div>
          </div>
          <ul className={styles.profiles}>
            {advisoryProfiles.map((p) => {
              const Icon = advisoryIcons[p.icon];
              const x = pick(p.text, lang);
              return (
                <li key={p.id}>
                  <a className={styles.profile} href={pathOf(`advisory:${p.id}`, lang)}>
                    <Icon aria-hidden="true" className={styles.profileIcon} strokeWidth={1.8} />
                    <b>{x.title}</b>
                    <small>{x.short}</small>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="band band-alt" data-count-section="trabalho">
        <div className="container">
          <h2>{pick(t.workTitle, lang)}</h2>
          <p className={`lead ${styles.sectionLead}`}>{pick(t.workLead, lang)}</p>
          <MethodRail>
            {pick(t.workSteps, lang).map(([title, text], i) => {
              const Icon = STEP_ICONS[i];
              return (
                <div key={title} className={styles.step}>
                  <div className={styles.stepIcon}>
                    <Icon aria-hidden="true" strokeWidth={1.8} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              );
            })}
          </MethodRail>
        </div>
      </section>

      <section className="band" data-count-section="apoio">
        <div className={`container ${styles.split}`}>
          <div>
            <h2>{pick(t.supportTitle, lang)}</h2>
            <p className={`lead ${styles.sectionLead}`}>{pick(t.supportLead, lang)}</p>
            <ul className={styles.support}>
              {pick(t.support, lang).map(([title, text], i) => (
                <SupportCard key={title} icon={SUPPORT_ICONS[i]} title={title} text={text} index={i} />
              ))}
            </ul>
          </div>
          <Orbit you={pick(t.orbitYou, lang)} me={pick(t.orbitMe, lang)} />
        </div>
      </section>

      <section className="band band-alt" data-count-section="eu">
        <div className={`container ${styles.split}`}>
          <PhotoFrame />
          <div>
            <h2>{pick(t.meTitle, lang)}</h2>
            <p className={`lead ${styles.sectionLead}`}>{pick(t.meLead, lang)}</p>
            <p className={styles.mePlace}>{pick(t.mePlace, lang)}</p>
            <div className="actions">
              <a className="btn" href={pathOf("about", lang)}>
                {pick(t.meButton, lang)} <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="band" data-count-section="leituras">
        <div className="container">
          <div className={styles.head}>
            <h2>{pick(t.readingsTitle, lang)}</h2>
            <p className="lead">{pick(t.readingsLead, lang)}</p>
          </div>
          <div className={styles.cards}>
            {readings.slice(0, HOME_READINGS).map((r, i) => (
              <ReadingCard key={r.id} reading={r} index={i} lang={lang} />
            ))}
          </div>
          {readings.length > HOME_READINGS && (
            <div className={`actions ${styles.helpActions}`}>
              <a className="btn" href={pathOf("readings", lang)}>
                {pick(t.allReadings, lang)} <ArrowRight aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </section>

      <section className="band band-alt" id="ajuda" data-count-section="ajuda">
        <div className="container">
          <div className={styles.head}>
            <h2>{pick(t.navHelp, lang)}</h2>
            <p className="lead">{pick(t.helpLead, lang)}</p>
          </div>
          <Channels lang={lang} />
          <div className={`actions ${styles.helpActions}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.leaveMessage, lang)} <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
