/**
 * A service's own page (D-064), for a client with a particular need: here, heirs who live outside Brazil.
 * Same frame and behaviour as the B2B pages (the petrol stage at the top and at the end, bands between, the
 * lean top bar, "Back to Representation" only when opened from that panel, D-065),
 * with the sections a client reads in order: is it my case, who inherits, what can be done from afar, the
 * steps, why look at it now, what helps, the words, the questions and the limits. The first-review
 * questionnaire opens at the end with ?form=<slug> (D-055).
 */
import { FileSearch, Globe, House, IdCard, KeyRound, PenLine, Plane, Search, Stamp, Users, Video, type LucideIcon } from "lucide-react";
import { pick, type Locale } from "@/lib/i18n";
import { FORM_PARAM, pathOf } from "@/lib/routes";
import type { Service } from "@/lib/services";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import landing from "../b2b/ProductLanding.module.css";
import { BackToB2b } from "../b2b/BackToB2b";
import { FormFold } from "../b2b/FormFold";
import { SupportCard } from "../cards/Cards";
import { WhoInherits } from "./WhoInherits";
import styles from "./ServiceLanding.module.css";

const CASE_ICONS: LucideIcon[] = [House, Users, Plane, Search, KeyRound, Globe];
const FAR_ICONS: LucideIcon[] = [PenLine, Stamp, IdCard, Video, FileSearch];

function Globe3D() {
  return (
    <svg className={styles.globe} viewBox="0 0 320 320" aria-hidden="true">
      <circle className={styles.ring} cx="160" cy="160" r="140" />
      <ellipse className={styles.ring} cx="160" cy="160" rx="140" ry="54" />
      <ellipse className={styles.ring} cx="160" cy="160" rx="62" ry="140" />
      <path className={styles.arc} d="M196 222 C 150 120, 110 90, 70 84" />
      <path className={styles.arc} d="M196 222 C 230 140, 250 110, 262 96" />
      <path className={styles.arc} d="M196 222 C 170 170, 120 160, 88 176" />
      <circle className={styles.dot} cx="70" cy="84" r="6" />
      <circle className={styles.dot} cx="262" cy="96" r="6" />
      <circle className={styles.dot} cx="88" cy="176" r="6" />
      <circle className={styles.home} cx="196" cy="222" r="9" />
    </svg>
  );
}

export function ServiceLanding({ service, lang }: { service: Service; lang: Locale }) {
  const x = pick(service.text, lang);
  const page = pathOf(`service:${service.id}`, lang);
  const first = `${page}?${FORM_PARAM}=${pick(service.forms, lang)}#formulario`;
  const contact = pathOf("help", lang);
  const structured = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: x.title,
    description: x.description,
    url: `${site.url}${page}`,
    serviceType: x.label,
    areaServed: "Worldwide",
    availableLanguage: ["pt-BR", "en", "es"],
    inLanguage: lang,
    provider: { "@type": "Person", name: site.author.name, url: site.url },
  };
  const Cta = ({ onStage = false }: { onStage?: boolean }) => (
    <div className={`actions ${onStage ? landing.center : ""}`}>
      <a className="btn btn-main" href={first}>
        {x.cta}
      </a>
      {onStage ? (
        <>
          <a className={`btn ${landing.onStage}`} href={contact}>
            {x.talk}
          </a>
          <BackToB2b from="representation" className={`btn ${landing.onStage}`} href={pathOf("representation", lang)}>
            {pick(t.repBack, lang)}
          </BackToB2b>
        </>
      ) : (
        <a className={`btn ${landing.onStage}`} href="#como-funciona">
          {x.how}
        </a>
      )}
    </div>
  );

  return (
    <div className={landing.landing} data-lean-page>
      <section className={`container ${landing.top}`}>
        <div className={`${landing.stage} ${landing.hero}`}>
          <div>
            <p className={landing.label}>{x.label}</p>
            <h1 className={landing.title} id="painel-titulo" tabIndex={-1}>
              {x.title}
            </h1>
            <p className={landing.lead}>{x.lead}</p>
            <Cta />
          </div>
          <div className={landing.heroArt}>
            <Globe3D />
          </div>
        </div>
      </section>

      <section className={`band ${landing.band}`}>
        <div className="container">
          <p className={landing.eyebrow}>{x.cases.eyebrow}</p>
          <h2 className={landing.heading}>{x.cases.heading}</h2>
          <ul className={styles.cards}>
            {x.cases.items.map(([title, text], i) => (
              <SupportCard key={title} icon={CASE_ICONS[i % CASE_ICONS.length]} title={title} text={text} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <section className={`band band-alt ${landing.band}`}>
        <div className="container">
          <h2 className={landing.heading}>{x.who.heading}</h2>
          <ul className={`${landing.trust} ${styles.two}`}>
            {x.who.items.map(([title, text]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </li>
            ))}
          </ul>
          <WhoInherits x={x.tree} />
        </div>
      </section>

      <section className={`band ${landing.band}`}>
        <div className="container">
          <h2 className={landing.heading}>{x.far.heading}</h2>
          <ul className={styles.cards}>
            {x.far.items.map(([title, text], i) => (
              <SupportCard key={title} icon={FAR_ICONS[i % FAR_ICONS.length]} title={title} text={text} index={i + 6} />
            ))}
          </ul>
        </div>
      </section>

      <section className={`band band-alt ${landing.band}`} id="como-funciona">
        <div className="container">
          <p className={landing.eyebrow}>{x.how}</p>
          <h2 className={landing.heading}>{x.steps.heading}</h2>
          <ol className={`${landing.steps} ${styles.steps}`}>
            {x.steps.items.map(([step, what]) => (
              <li key={step}>
                <b>{step}</b>
                <span>{what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`band ${landing.band}`}>
        <div className="container">
          <h2 className={landing.heading}>{x.time.heading}</h2>
          <p className="lead">{x.time.lead}</p>
          <ul className={styles.risks}>
            {x.time.items.map(([title, text]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`band band-alt ${landing.band}`}>
        <div className={`container ${styles.bring}`}>
          <div>
            <h2 className={landing.heading}>{x.bring.heading}</h2>
            <p className="lead">{x.bring.note}</p>
            <div className="actions">
              <a className="btn btn-main" href={first}>
                {x.cta}
              </a>
            </div>
          </div>
          <ul className={styles.checks}>
            {x.bring.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`band ${landing.band}`}>
        <div className="container">
          <h2 className={landing.heading}>{x.words.heading}</h2>
          <dl className={styles.words}>
            {x.words.items.map(([word, meaning]) => (
              <div key={word}>
                <dt>{word}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`band band-alt ${landing.band}`}>
        <div className="container">
          <h2 className={landing.heading}>{x.faq.heading}</h2>
          <div className={landing.faq}>
            {x.faq.items.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`band ${landing.band}`}>
        <div className="container">
          <h2 className={landing.heading}>{x.limits.heading}</h2>
          <ul className={landing.limits}>
            {x.limits.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`container ${landing.bottom}`}>
        <div className={`${landing.stage} ${landing.final}`}>
          <h2 className={landing.finalTitle}>{x.final}</h2>
          <Cta onStage />
          <p className={landing.independence}>
            {site.author.name} · {pick(t.roleShort, lang)} · {site.author.registration}
          </p>
        </div>
      </section>

      {/* First-review questionnaire, only with ?form=<slug> (D-055, D-064). */}
      <FormFold pageId={service.id} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
    </div>
  );
}
