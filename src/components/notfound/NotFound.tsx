import { ArrowRight, BookOpen, Compass, MessageCircle, User } from "lucide-react";
import { Mark } from "@/components/Brand";
import { Motif } from "@/components/Motif";
import { resolveView } from "@/components/panel/views";
import { advisoryById, readings, situationById } from "@/lib/content";
import { LOCALES, pick, prefix, type Locale } from "@/lib/i18n";
import { allViews, pathOf, segmentsOf, type View } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import { Closest, type Candidate } from "./Closest";
import styles from "./NotFound.module.css";

/**
 * The 404 page (D-025), in the three languages at once: only the block of the page language shows
 * (CSS on <html lang>), so the same static page serves "/xyz", "/en/xyz" and "/es/xyz" without a flash.
 * A big "404" over the site's geometric shapes, the closest real page to the address typed (Closest)
 * and the four ways in. `framed` adds a top bar and the name with OAB, for the global page, which has no
 * header or footer.
 */
const SHORTCUTS: { view: View; Icon: typeof Compass }[] = [
  { view: "situations", Icon: Compass },
  { view: "readings", Icon: BookOpen },
  { view: "about", Icon: User },
  { view: "help", Icon: MessageCircle },
];

/** Words a page can be looked up by, in the three languages: its address, title, group and themes, and its id. */
function wordsOf(view: View): string[] {
  const [kind, id] = view.split(":");
  const texts: string[] = [id ?? kind];
  for (const l of LOCALES) {
    texts.push(segmentsOf(view, l).join(" "), resolveView(view, l)?.title ?? "");
    const s = kind === "situation" ? situationById(id) : undefined;
    if (s) {
      const x = pick(s.text, l);
      texts.push(x.group, x.headline, ...x.atStake);
    }
    const r = kind === "reading" ? readings.find((x) => x.id === id) : undefined;
    if (r) texts.push(pick(r.text, l).summary);
    const p = kind === "advisory" && id ? advisoryById(id) : undefined;
    if (p) {
      const x = pick(p.text, l);
      texts.push(x.short, x.headline, ...x.risks);
    }
  }
  const words = texts
    .join(" ")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 4);
  return [...new Set(words)];
}

/** Every page a mistyped address may have meant. */
function candidates(lang: Locale): Candidate[] {
  return allViews()
    .filter((v) => v !== "home" && v !== "sent" && v !== "failed")
    .map((view) => ({ href: pathOf(view, lang), title: resolveView(view, lang)?.title ?? "", words: wordsOf(view) }));
}

export function NotFound({ framed = false }: { framed?: boolean }) {
  // Inside the site layout the page already has its <main>.
  const Body = framed ? "main" : "div";
  return (
    <>
      {LOCALES.map((lang) => (
        <div key={lang} className={styles.block} data-lang={lang}>
          {framed && (
            <header className={`container ${styles.bar}`}>
              <a href={prefix(lang) || "/"} className={styles.brand} aria-label={pick(t.homeLabel, lang)}>
                <Mark size={40} />
                <span>
                  <b>{site.author.name}</b>
                  <small>{pick(t.role, lang)}</small>
                </span>
              </a>
            </header>
          )}

          <Body className={`container ${styles.main}`} lang={lang === "pt" ? "pt-BR" : lang} id={framed ? "conteudo" : undefined}>
            <section className={styles.hero}>
              <Motif seed="nf-a" strength={7} className={`${styles.shape} ${styles.shapeA}`} />
              <Motif seed="nf-b" strength={7} className={`${styles.shape} ${styles.shapeB}`} />
              <Motif seed="nf-c" strength={6} className={`${styles.shape} ${styles.shapeC}`} />
              <p className={styles.code} aria-hidden="true">
                4<span>0</span>4
              </p>
              <p className={styles.eyebrow}>{pick(t.notFoundEyebrow, lang)}</p>
              <h1 className={styles.title}>{pick(t.notFoundTitle, lang)}</h1>
              <p className={styles.lead}>{pick(t.notFoundText, lang)}</p>
              <div className="actions">
                <a className="btn btn-main" href={pathOf("home", lang)}>
                  {pick(t.backHome, lang)} <ArrowRight aria-hidden="true" />
                </a>
                <a className="btn" href={pathOf("help", lang)}>
                  {pick(t.navHelp, lang)}
                </a>
              </div>
            </section>

            <Closest lang={lang} heading={pick(t.notFoundMaybe, lang)} candidates={candidates(lang)} />

            <section className={styles.start}>
              <h2>{pick(t.notFoundStart, lang)}</h2>
              <ul className={styles.ways}>
                {SHORTCUTS.map(({ view, Icon }) => {
                  const panel = resolveView(view, lang);
                  return (
                    <li key={view}>
                      <a href={pathOf(view, lang)} className={styles.way}>
                        <Motif seed={`nf-${view}`} className={styles.wayMotif} />
                        <Icon className={styles.wayIcon} aria-hidden="true" strokeWidth={1.8} />
                        <b>{panel?.title}</b>
                        <span>{panel?.description}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          </Body>

          {framed && (
            <footer className={`container ${styles.foot}`}>
              {site.author.name} · {pick(t.role, lang)}
            </footer>
          )}
        </div>
      ))}
    </>
  );
}
