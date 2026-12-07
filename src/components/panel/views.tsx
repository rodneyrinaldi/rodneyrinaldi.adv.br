/**
 * Panel views (D-007). One function turns a view into content, so the overlay panel and the full page
 * (for visitors arriving from outside) always show exactly the same thing, in the page language.
 */
import { MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { readings, situationById, situations } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { pathOf, type View } from "@/lib/routes";
import { addressLine, cityLine, site } from "@/lib/site";
import { t } from "@/lib/texts";
import { Lockup } from "../Brand";
import { ReadingCard, SituationCard } from "../cards/Cards";
import { Channels } from "../shared/Channels";
import { Avatar } from "../shared/PhotoFrame";
import { ContactForm } from "./ContactForm";
import styles from "./Panel.module.css";

export type Crumb = { label: string; href?: string };
export type NavLink = { label: string; href: string };
export type PanelView = {
  title: string;
  description: string;
  crumbs: Crumb[];
  body: ReactNode;
  previous?: NavLink;
  next?: NavLink;
};

export function parentOf(view: PanelView): string | undefined {
  for (let i = view.crumbs.length - 2; i >= 0; i--) if (view.crumbs[i].href) return view.crumbs[i].href;
  return undefined;
}

/** Panel title: h1 when shown as a full page (one h1 per page), h2 over another page. */
function Title({ children, page }: { children: ReactNode; page: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <Heading className={styles.title} id="painel-titulo" tabIndex={-1}>
      {children}
    </Heading>
  );
}

const List = ({ items }: { items: readonly ReactNode[] }) => (
  <ul className={styles.list}>
    {items.map((x, i) => (
      <li key={i}>{x}</li>
    ))}
  </ul>
);

export function resolveView(view: View, lang: Locale, asPage = false): PanelView | null {
  const home: Crumb = { label: pick(t.home, lang), href: pathOf("home", lang) };
  const [kind, id] = view.split(":");

  if (kind === "situations") {
    return {
      title: pick(t.navSituations, lang),
      description: pick(t.situationsDescription, lang),
      crumbs: [home, { label: pick(t.navSituations, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.situationsTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.situationsPick, lang)}</p>
          <div className={styles.cards}>
            {situations.map((s, i) => (
              <SituationCard key={s.id} situation={s} index={i} lang={lang} />
            ))}
          </div>
        </>
      ),
    };
  }

  if (kind === "situation") {
    const i = situations.findIndex((s) => s.id === id);
    if (i < 0) return null;
    const s = situations[i];
    const text = pick(s.text, lang);
    const prev = situations[i - 1];
    const next = situations[i + 1];
    return {
      title: text.title,
      description: text.headline,
      crumbs: [home, { label: pick(t.navSituations, lang), href: pathOf("situations", lang) }, { label: text.title }],
      previous: prev && { label: pick(prev.text, lang).title, href: pathOf(`situation:${prev.id}`, lang) },
      next: next && { label: pick(next.text, lang).title, href: pathOf(`situation:${next.id}`, lang) },
      body: (
        <>
          <p className={styles.eyebrow}>{text.group}</p>
          <Title page={asPage}>{text.headline}</Title>
          <div className={styles.cols}>
            <div>
              <h3 className={styles.sub}>{pick(t.atStake, lang)}</h3>
              <List items={text.atStake} />
            </div>
            <div>
              <h3 className={styles.sub}>{pick(t.howIHandle, lang)}</h3>
              <p className={styles.strong}>{text.howI}</p>
              <h3 className={styles.sub}>{pick(t.bring, lang)}</h3>
              <List items={text.bring} />
            </div>
          </div>
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.talkAboutThis, lang)}
            </a>
            {s.herdei && (
              <a className="btn" href={site.herdeiUrl} target="_blank" rel="noopener">
                {pick(t.herdeiGuide, lang)}
              </a>
            )}
          </div>
        </>
      ),
    };
  }

  if (kind === "readings") {
    return {
      title: pick(t.navReadings, lang),
      description: pick(t.readingsDescription, lang),
      crumbs: [home, { label: pick(t.navReadings, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.navReadings, lang)}</Title>
          <p className={styles.intro}>{pick(t.readingsPick, lang)}</p>
          <div className={styles.cards}>
            {readings.map((r, i) => (
              <ReadingCard key={r.id} reading={r} index={i} lang={lang} />
            ))}
          </div>
        </>
      ),
    };
  }

  if (kind === "reading") {
    const i = readings.findIndex((r) => r.id === id);
    if (i < 0) return null;
    const r = readings[i];
    const text = pick(r.text, lang);
    const situation = situationById(r.situation);
    const prev = readings[i - 1];
    const next = readings[i + 1];
    return {
      title: text.title,
      description: text.summary,
      crumbs: [home, { label: pick(t.navReadings, lang), href: pathOf("readings", lang) }, { label: text.title }],
      previous: prev && { label: pick(prev.text, lang).title, href: pathOf(`reading:${prev.id}`, lang) },
      next: next && { label: pick(next.text, lang).title, href: pathOf(`reading:${next.id}`, lang) },
      body: (
        <>
          {situation && <p className={styles.eyebrow}>{pick(situation.text, lang).group}</p>}
          <Title page={asPage}>{text.title}</Title>
          <div className={styles.prose}>
            {text.paragraphs.map((p, k) => (
              <p key={k}>{p}</p>
            ))}
          </div>
          <div className={`actions ${styles.more}`}>
            <a className="btn" href={pathOf("help", lang)}>
              {pick(t.askAboutThis, lang)}
            </a>
          </div>
          {r.draft && <p className={`note ${styles.noteSpace}`}>{pick(t.sampleNote, lang)}</p>}
        </>
      ),
    };
  }

  if (kind === "about") {
    return {
      title: pick(t.navAbout, lang),
      description: pick(t.aboutDescription, lang),
      crumbs: [home, { label: pick(t.navAbout, lang) }],
      body: (
        <>
          <div className={styles.bio}>
            <Avatar className={styles.avatar} />
            <div>
              <Title page={asPage}>{site.author.name}</Title>
              <p className={styles.registration}>{pick(t.role, lang)}</p>
            </div>
          </div>
          <p className={styles.strongLead}>{pick(t.aboutIntro, lang)}</p>
          <p className="note">{pick(t.aboutDraft, lang)}</p>
          <h3 className={styles.sub}>{pick(t.practiceAreas, lang)}</h3>
          <ul className={`${styles.list} ${styles.twoCols}`}>
            {pick(t.areas, lang).map(([area, what]) => (
              <li key={area}>
                <b>{area}</b>: {what}
              </li>
            ))}
          </ul>
          <h3 className={styles.sub}>{pick(t.education, lang)}</h3>
          <ul className={styles.timeline}>
            {pick(t.degrees, lang).map(([degree, where]) => (
              <li key={degree}>
                <b>{degree}</b>
                <span>{where}</span>
              </li>
            ))}
          </ul>
          <h3 className={styles.sub}>{pick(t.howItWorks, lang)}</h3>
          <ol className={styles.steps}>
            {pick(t.howSteps, lang).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <div className={styles.signature}>
            <Lockup role={pick(t.roleShort, lang)} />
          </div>
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.navHelp, lang)}
            </a>
          </div>
        </>
      ),
    };
  }

  if (kind === "help") {
    return {
      title: pick(t.navHelp, lang),
      description: pick(t.helpDescription, lang),
      crumbs: [home, { label: pick(t.navHelp, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.navHelp, lang)}</Title>
          <p className={styles.intro}>{pick(t.helpLead, lang)}</p>
          <div className={styles.channels}>
            <Channels lang={lang} stacked />
          </div>
          <div className={styles.or}>{pick(t.orMessage, lang)}</div>
          <ContactForm lang={lang} />
          <div className={styles.info}>
            <p>
              <MapPin aria-hidden="true" />
              <span>
                {addressLine()} · {cityLine()}
                <br />
                {pick(t.serviceNote, lang)}
              </span>
            </p>
          </div>
        </>
      ),
    };
  }

  if (kind === "privacy") {
    return {
      title: pick(t.privacy, lang),
      description: pick(t.privacyDescription, lang),
      crumbs: [home, { label: pick(t.privacy, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.privacy, lang)}</Title>
          <div className={styles.prose}>
            {pick(t.privacyBlocks, lang).map(([heading, text]) => (
              <section key={heading}>
                <h3 className={styles.sub}>{heading}</h3>
                <p>
                  {text}
                  {heading === pick(t.privacyBlocks, lang)[0][0] && (
                    <>
                      {" "}
                      <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
                    </>
                  )}
                </p>
              </section>
            ))}
          </div>
          <p className={`note ${styles.noteSpace}`}>{pick(t.privacyUpdated, lang)}</p>
        </>
      ),
    };
  }

  return null;
}
