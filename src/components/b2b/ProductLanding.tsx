/**
 * B2B full pages (D-044 to D-047): a product's own page, the official one (D-043), opened from its card and
 * from links shared on social media; and the "coming soon" page. Never panels. While one of these pages is
 * on screen the top bar keeps only the author, B2B and the preferences (`data-lean-page`, SiteHeader).
 *
 * The product's brand (stj-mcp: the stacked logo and the horizontal one, recolored to the site palette)
 * sits on the site's deep petrol in both themes, because it is drawn for a dark background (D-049).
 */
import Link from "next/link";
import { isLive, products, type Product } from "@/lib/products";
import { pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import { ProductCard } from "../cards/Cards";
import { BackToB2b } from "./BackToB2b";
import { FormFold } from "./FormFold";
import { InClaude } from "./InClaude";
import styles from "./ProductLanding.module.css";

export function ProductLanding({ product, lang }: { product: Product; lang: Locale }) {
  const x = product.landing && pick(product.landing.text, lang);
  if (!x) return null;
  const brand = product.brand;
  const name = pick(product.text, lang).name;
  const contact = pathOf("help", lang);
  // The product's own download and guide pages (D-063), in Portuguese only; without them the main button
  // asks for contact, as before.
  const install = product.landing?.install;
  const main = install ? { href: install.download, label: x.install.download } : { href: contact, label: x.cta };
  const structured = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description: x.lead,
    url: `${site.url}${pathOf(`product:${product.id}`, lang)}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: product.landing?.os,
    ...(install && { downloadUrl: install.download, installUrl: install.guide }),
    inLanguage: lang,
    author: { "@type": "Person", name: site.author.name, url: site.url },
  };

  return (
    <div className={styles.landing} data-lean-page>
      <section className={`container ${styles.top}`}>
        <div className={`${styles.stage} ${styles.hero}`}>
          <div className={styles.heroText}>
            <p className={styles.label}>{x.label}</p>
            <h1 className={styles.title} id="painel-titulo" tabIndex={-1}>
              {x.title}
            </h1>
            <p className={styles.lead}>{x.lead}</p>
            <div className="actions">
              <a className="btn btn-main" href={main.href} hrefLang={install && "pt-BR"}>
                {main.label}
              </a>
              {install && (
                <a className={`btn ${styles.onStage}`} href={install.guide} hrefLang="pt-BR">
                  {x.install.guide}
                </a>
              )}
              <a className={`btn ${styles.onStage}`} href="#como-funciona">
                {x.howCta}
              </a>
            </div>
          </div>
          {brand && (
            <div className={styles.heroArt}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brand.stacked} width={720} height={447} alt={brand.alt} decoding="async" />
            </div>
          )}
        </div>
      </section>

      <section className={`band ${styles.band}`}>
        <div className={`container ${styles.split}`}>
          <div>
            <p className={styles.eyebrow}>{x.example.heading}</p>
            <h2 className={styles.heading}>{x.forWhom.heading}</h2>
            <p className="lead">{x.forWhom.text}</p>
          </div>
          <figure className={styles.chat}>
            {brand && (
              <figcaption className={styles.chatBar}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={brand.lockup} width={678} height={149} alt={brand.alt} decoding="async" />
              </figcaption>
            )}
            <div className={`${styles.msg} ${styles.question}`}>
              <small>{x.example.you}</small>
              {x.example.question}
            </div>
            <div className={`${styles.msg} ${styles.answer}`}>
              <small>{x.example.who}</small>
              {x.example.answer}
              <code className={styles.cite}>{x.example.citation}</code>
            </div>
            <p className={styles.chatNote}>{x.example.note}</p>
          </figure>
        </div>
      </section>

      <section className={`band band-alt ${styles.band}`} id="como-funciona">
        <div className="container">
          <p className={styles.eyebrow}>{x.howCta}</p>
          <h2 className={styles.heading}>{x.steps.heading}</h2>
          <ol className={styles.steps}>
            {x.steps.items.map(([step, what]) => (
              <li key={step}>
                <b>{step}</b>
                <span>{what}</span>
              </li>
            ))}
          </ol>
          {install && (
            <>
              <div className={`actions ${styles.accessActions}`}>
                <a className="btn btn-main" href={install.download} hrefLang="pt-BR">
                  {x.install.download}
                </a>
                <a className="btn" href={install.guide} hrefLang="pt-BR">
                  {x.install.guide}
                </a>
              </div>
              <p className={`note ${styles.installNote}`}>{x.install.note}</p>
            </>
          )}
        </div>
      </section>

      {product.screens && <InClaude x={x.inClaude} screens={product.screens} />}

      <section className={`band ${styles.band}`}>
        <div className="container">
          <h2 className={styles.heading}>{x.asks.heading}</h2>
          <ul className={styles.asks}>
            {x.asks.items.map(([ask, what]) => (
              <li key={ask}>
                <q>{ask}</q>
                <span>{what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`band band-alt ${styles.band}`}>
        <div className="container">
          <h2 className={styles.heading}>{x.trust.heading}</h2>
          <ul className={styles.trust}>
            {x.trust.items.map(([title, what]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{what}</span>
              </li>
            ))}
          </ul>
          <p className={`note ${styles.trustNote}`}>{x.trust.note}</p>
        </div>
      </section>

      <section className={`band ${styles.band}`}>
        <div className="container">
          <h2 className={styles.heading}>{x.access.heading}</h2>
          <p className="lead">{x.access.lead}</p>
          <ul className={styles.access}>
            {x.access.items.map(([title, what]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{what}</span>
              </li>
            ))}
          </ul>
          <div className={`actions ${styles.accessActions}`}>
            {install && (
              <a className="btn btn-main" href={install.download} hrefLang="pt-BR">
                {x.install.free}
              </a>
            )}
            <a className="btn" href={contact}>
              {x.access.cta}
            </a>
          </div>
        </div>
      </section>

      <section className={`band band-alt ${styles.band}`}>
        <div className="container">
          <h2 className={styles.heading}>{x.limits.heading}</h2>
          <ul className={styles.limits}>
            {x.limits.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`band ${styles.band}`}>
        <div className="container">
          <h2 className={styles.heading}>{x.faq.heading}</h2>
          <div className={styles.faq}>
            {x.faq.items.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.bottom}`}>
        <div className={`${styles.stage} ${styles.final}`}>
          {brand && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={styles.finalLockup} src={brand.lockup} width={678} height={149} alt={brand.alt} decoding="async" />
          )}
          <h2 className={styles.finalTitle}>{x.final}</h2>
          <div className={`actions ${styles.center}`}>
            <a className="btn btn-main" href={main.href} hrefLang={install && "pt-BR"}>
              {main.label}
            </a>
            <BackToB2b className={`btn ${styles.onStage}`} href={pathOf("b2b", lang)}>
              {pick(t.b2bBack, lang)}
            </BackToB2b>
          </div>
          <p className={styles.independence}>{x.independence}</p>
        </div>
      </section>

      {/* Questionnaire opened by a link with ?form=<slug>, at the end: the visitor answers after reading about
          the product, just before the footer. Renders nothing otherwise (D-055, D-056). */}
      <FormFold productId={product.id} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }} />
    </div>
  );
}

export function SoonPage({ lang }: { lang: Locale }) {
  const live = products.filter(isLive);
  return (
    <div className={styles.landing} data-lean-page>
      <section className={`container ${styles.top} ${styles.soon}`}>
        <p className={styles.eyebrowPage}>{pick(t.soonEyebrow, lang)}</p>
        <h1 className={styles.soonTitle} id="painel-titulo" tabIndex={-1}>
          {pick(t.soonTitle, lang)}
        </h1>
        <p className="lead">{pick(t.soonLead, lang)}</p>
        <div className={styles.soonCards}>
          {products
            .filter((p) => !isLive(p))
            .map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} plain />
            ))}
        </div>
        <div className={`actions ${styles.soonActions}`}>
          <a className="btn btn-main" href={pathOf("help", lang)}>
            {pick(t.soonCta, lang)}
          </a>
          {live.map((p) => (
            <Link key={p.id} className="btn" href={pathOf(`product:${p.id}`, lang)}>
              {pick(t.soonAvailable, lang)}: {pick(p.text, lang).name}
            </Link>
          ))}
          <BackToB2b className="btn" href={pathOf("b2b", lang)}>
            {pick(t.b2bBack, lang)}
          </BackToB2b>
        </div>
      </section>
    </div>
  );
}
