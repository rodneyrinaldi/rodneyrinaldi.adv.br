/**
 * Panel views (D-007). One function turns a view into content, so the overlay panel and the full page
 * (for visitors arriving from outside) always show exactly the same thing, in the page language.
 */
import { MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { advisoryProfiles, readings, situationById, situations } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { productById, products } from "@/lib/products";
import { isLiveService, serviceById, services } from "@/lib/services";
import { pathOf, type View } from "@/lib/routes";
import { addressLine, cityLine, site } from "@/lib/site";
import { t } from "@/lib/texts";
import { Lockup } from "../Brand";
import { ProductLanding, SoonPage } from "../b2b/ProductLanding";
import { ServiceLanding } from "../services/ServiceLanding";
import { AdvisoryCard, ProductCard, ReadingCard, ServiceCard, SituationCard } from "../cards/Cards";
import { Channels } from "../shared/Channels";
import { Avatar } from "../shared/PhotoFrame";
import { ContactForm } from "./ContactForm";
import { DivisionSimulator } from "./DivisionSimulator";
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
    const related = readings.filter((r) => r.situation === s.id);
    const advisory = advisoryProfiles.filter((p) => p.situations.includes(s.id));
    // Published services of this situation (D-064); a draft stays out of the panel.
    const served = services.filter((sv) => sv.situation === s.id && isLiveService(sv));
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
          {related.length > 0 && (
            <>
              <h3 className={`${styles.sub} ${styles.relatedTitle}`}>{pick(t.relatedReadings, lang)}</h3>
              <div className={styles.cards}>
                {related.map((r, k) => (
                  <ReadingCard key={r.id} reading={r} index={k} lang={lang} />
                ))}
              </div>
            </>
          )}
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.talkAboutThis, lang)}
            </a>
            {s.simulator && (
              <a className="btn" href={pathOf("simulator", lang)}>
                {pick(t.simOpen, lang)}
              </a>
            )}
            {advisory.map((p) => (
              <a key={p.id} className="btn" href={pathOf(`advisory:${p.id}`, lang)}>
                {pick(t.navAdvisory, lang)}: {pick(p.text, lang).title}
              </a>
            ))}
            {s.herdei && (
              <a className="btn" href={site.herdeiUrl} target="_blank" rel="noopener">
                {pick(t.herdeiGuide, lang)}
              </a>
            )}
          </div>
          {served.map((sv) => (
            <p key={sv.id} className={styles.serviceLine}>
              <a href={pathOf(`service:${sv.id}`, lang)} data-no-panel>
                {pick(sv.text, lang).situationLine}
              </a>
            </p>
          ))}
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
            {situation && (
              <a className="btn" href={pathOf(`situation:${situation.id}`, lang)}>
                {pick(t.seeSituation, lang)}: {pick(situation.text, lang).title}
              </a>
            )}
          </div>
          {r.draft && <p className={`note ${styles.noteSpace}`}>{pick(t.sampleNote, lang)}</p>}
        </>
      ),
    };
  }

  if (kind === "simulator") {
    const family = situationById("familia");
    return {
      title: pick(t.simTitle, lang),
      description: pick(t.simDescription, lang),
      crumbs: [
        home,
        ...(family ? [{ label: pick(family.text, lang).title, href: pathOf(`situation:${family.id}`, lang) }] : []),
        { label: pick(t.simShort, lang) },
      ],
      body: (
        <>
          {family && <p className={styles.eyebrow}>{pick(family.text, lang).group}</p>}
          <Title page={asPage}>{pick(t.simTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.simDescription, lang)}</p>
          <p className="note">{pick(t.simPrivacy, lang)}</p>
          <DivisionSimulator lang={lang} />
        </>
      ),
    };
  }

  if (kind === "advisory" && !id) {
    return {
      title: pick(t.advTitle, lang),
      description: pick(t.advDescription, lang),
      crumbs: [home, { label: pick(t.navAdvisory, lang) }],
      body: (
        <>
          <p className={styles.eyebrow}>{pick(t.advEyebrow, lang)}</p>
          <Title page={asPage}>{pick(t.advTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.advLead, lang)}</p>
          <div className={styles.cols}>
            <div>
              <h3 className={styles.sub}>{pick(t.advIndividual, lang)}</h3>
              <p>{pick(t.advIndividualText, lang)}</p>
            </div>
            <div>
              <h3 className={styles.sub}>{pick(t.advGroup, lang)}</h3>
              <p>{pick(t.advGroupText, lang)}</p>
            </div>
          </div>
          <p className="note">{pick(t.advGroupRule, lang)}</p>
          <h3 className={styles.sub}>{pick(t.advHow, lang)}</h3>
          <ol className={styles.steps}>
            {pick(t.advSteps, lang).map(([step, what]) => (
              <li key={step}>
                <b>{step}</b>: {what}
              </li>
            ))}
          </ol>
          <h3 className={`${styles.sub} ${styles.relatedTitle}`}>{pick(t.advProfiles, lang)}</h3>
          <div className={styles.cards}>
            {advisoryProfiles.map((p) => (
              <AdvisoryCard key={p.id} profile={p} lang={lang} />
            ))}
          </div>
          <p className={`note ${styles.noteSpace}`}>{pick(t.advMonthly, lang)}</p>
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.advTalk, lang)}
            </a>
          </div>
        </>
      ),
    };
  }

  if (kind === "advisory") {
    const i = advisoryProfiles.findIndex((p) => p.id === id);
    if (i < 0) return null;
    const p = advisoryProfiles[i];
    const text = pick(p.text, lang);
    const prev = advisoryProfiles[i - 1];
    const next = advisoryProfiles[i + 1];
    const related = readings.filter((r) => p.situations.includes(r.situation));
    return {
      title: `${pick(t.navAdvisory, lang)}: ${text.title}`,
      description: text.headline,
      crumbs: [home, { label: pick(t.navAdvisory, lang), href: pathOf("advisory", lang) }, { label: text.title }],
      previous: prev && { label: pick(prev.text, lang).title, href: pathOf(`advisory:${prev.id}`, lang) },
      next: next && { label: pick(next.text, lang).title, href: pathOf(`advisory:${next.id}`, lang) },
      body: (
        <>
          <p className={styles.eyebrow}>
            {pick(t.advEyebrow, lang)} · {text.title}
          </p>
          <Title page={asPage}>{text.headline}</Title>
          <div className={styles.cols}>
            <div>
              <h3 className={styles.sub}>{pick(t.advRisks, lang)}</h3>
              <List items={text.risks} />
            </div>
            <div>
              <h3 className={styles.sub}>{pick(t.advCovers, lang)}</h3>
              <List items={text.covers} />
            </div>
          </div>
          <div className={styles.cols}>
            <div>
              <h3 className={styles.sub}>{pick(t.advIndividual, lang)}</h3>
              <p>{pick(t.advIndividualText, lang)}</p>
            </div>
            <div>
              <h3 className={styles.sub}>{pick(t.advGroup, lang)}</h3>
              <p>{pick(t.advGroupText, lang)}</p>
            </div>
          </div>
          {related.length > 0 && (
            <>
              <h3 className={`${styles.sub} ${styles.relatedTitle}`}>{pick(t.relatedReadings, lang)}</h3>
              <div className={styles.cards}>
                {related.map((r, k) => (
                  <ReadingCard key={r.id} reading={r} index={k} lang={lang} />
                ))}
              </div>
            </>
          )}
          <p className={`note ${styles.noteSpace}`}>{pick(t.advMonthly, lang)}</p>
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.advTalk, lang)}
            </a>
            <a className="btn" href={pathOf("advisory", lang)}>
              {pick(t.advCta, lang)}
            </a>
            {p.situations.map((sid) => {
              const s = situationById(sid);
              return s ? (
                <a key={sid} className="btn" href={pathOf(`situation:${sid}`, lang)}>
                  {pick(t.seeSituation, lang)}: {pick(s.text, lang).title}
                </a>
              ) : null;
            })}
          </div>
        </>
      ),
    };
  }

  if (kind === "b2b") {
    return {
      title: pick(t.b2bTitle, lang),
      description: pick(t.b2bDescription, lang),
      crumbs: [home, { label: pick(t.navB2b, lang) }],
      body: (
        <>
          <p className={styles.eyebrow}>{pick(t.b2bEyebrow, lang)}</p>
          <Title page={asPage}>{pick(t.b2bTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.b2bLead, lang)}</p>
          {(["tool", "consulting"] as const).map((kind) => (
            <section key={kind} className={styles.group}>
              <h3 className={styles.groupTitle}>{pick(kind === "tool" ? t.b2bTools : t.b2bConsulting, lang)}</h3>
              <p className={styles.groupText}>{pick(kind === "tool" ? t.b2bToolsText : t.b2bConsultingText, lang)}</p>
              <div className={styles.cards}>
                {products
                  .filter((p) => p.kind === kind)
                  .map((p) => (
                    <ProductCard key={p.id} product={p} lang={lang} />
                  ))}
              </div>
            </section>
          ))}
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.b2bTalk, lang)}
            </a>
          </div>
        </>
      ),
    };
  }

  // Representation (D-065): a card per published service, each opening its own full page.
  if (kind === "representation") {
    const live = services.filter(isLiveService);
    return {
      title: pick(t.navRepresentation, lang),
      description: pick(t.repDescription, lang),
      crumbs: [home, { label: pick(t.navRepresentation, lang) }],
      body: (
        <>
          <p className={styles.eyebrow}>{pick(t.repEyebrow, lang)}</p>
          <Title page={asPage}>{pick(t.repTitle, lang)}</Title>
          <p className={styles.intro}>{pick(live.length ? t.repLead : t.repEmpty, lang)}</p>
          {live.length > 0 && (
            <div className={styles.cards}>
              {live.map((sv) => (
                <ServiceCard key={sv.id} service={sv} lang={lang} />
              ))}
            </div>
          )}
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.repTalk, lang)}
            </a>
          </div>
        </>
      ),
    };
  }

  // Full pages under /b2b, never panels (D-044): the "coming soon" page and each product's own page.
  if (kind === "soon") {
    return {
      title: pick(t.soonTitle, lang),
      description: pick(t.soonDescription, lang),
      crumbs: [home, { label: pick(t.navB2b, lang), href: pathOf("b2b", lang) }, { label: pick(t.soonTitle, lang) }],
      body: <SoonPage lang={lang} />,
    };
  }

  if (kind === "product") {
    const p = productById(id);
    const landing = p?.landing && pick(p.landing.text, lang);
    if (!p || !landing) return null;
    return {
      title: `${pick(p.text, lang).name}: ${landing.title}`,
      description: landing.lead,
      crumbs: [home, { label: pick(t.navB2b, lang), href: pathOf("b2b", lang) }, { label: pick(p.text, lang).name }],
      body: <ProductLanding product={p} lang={lang} />,
    };
  }

  if (kind === "service") {
    const sv = serviceById(id);
    if (!sv) return null;
    const x = pick(sv.text, lang);
    return {
      title: x.title,
      description: x.description,
      crumbs: [home, { label: pick(t.navRepresentation, lang), href: pathOf("representation", lang) }, { label: x.card.name }],
      body: <ServiceLanding service={sv} lang={lang} />,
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
