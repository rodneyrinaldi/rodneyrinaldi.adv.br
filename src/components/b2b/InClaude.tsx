/**
 * "In your Claude" (D-061): real screens of the product inside Claude Desktop, cut to what matters. Three
 * moments: where it shows up (the plugin list, with its row lifted), the question (with the tool mark lifted)
 * and the answer, the two sides of the same issue. The lifted pieces are cuts of the same screen laid over it,
 * so the emphasis never changes what the screen shows. The key facts are also real text, for small screens,
 * screen readers and the other languages (the screens are in Portuguese).
 */
import type { InClaudeText, ProductScreens } from "@/lib/products";
import { DepthStage } from "./DepthStage";
import styles from "./InClaude.module.css";

export function InClaude({ x, screens }: { x: InClaudeText; screens: ProductScreens }) {
  return (
    <section className={styles.section} aria-labelledby="no-claude">
      <DepthStage className={styles.stage}>
        <div className="container">
          <header className={styles.head}>
            <p className={styles.eyebrow}>{x.eyebrow}</p>
            <h2 className={styles.heading} id="no-claude">
              {x.heading}
            </h2>
            <p className={styles.lead}>{x.lead}</p>
          </header>

          <ol className={styles.flow}>
            {x.flow.map(([name, where]) => (
              <li key={name}>
                <b>{name}</b>
                <span>{where}</span>
              </li>
            ))}
          </ol>

          <div className={styles.scene}>
            <div className={styles.words}>
              <h3>{x.find.heading}</h3>
              <ol className={styles.guide}>
                {x.find.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <figure className={`${styles.window} ${styles.settings}`}>
              <div className={styles.screen}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.under} src={screens.plugins} width={1022} height={410} alt={x.find.alt} loading="lazy" decoding="async" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={`${styles.lifted} ${styles.row}`} src={screens.pluginRow} width={786} height={54} alt="" loading="lazy" decoding="async" />
              </div>
            </figure>
          </div>

          <div className={`${styles.scene} ${styles.flip}`}>
            <div className={styles.words}>
              <h3>{x.ask.heading}</h3>
              <p>{x.ask.text}</p>
            </div>
            <figure className={`${styles.window} ${styles.talk}`}>
              <div className={styles.screen}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.under} src={screens.question} width={756} height={180} alt={x.ask.alt} loading="lazy" decoding="async" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={`${styles.lifted} ${styles.used}`} src={screens.used} width={118} height={28} alt="" loading="lazy" decoding="async" />
              </div>
            </figure>
          </div>

          <div className={styles.answer}>
            <h3>{x.answer.heading}</h3>
            <p>{x.answer.text}</p>
            <div className={styles.sides}>
              {x.answer.sides.map((side, i) => (
                <figure key={side.citation} className={styles.side}>
                  <a className={styles.paper} href={screens.sides[i].src} target="_blank" rel="noopener">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={screens.sides[i].src} width={696} height={screens.sides[i].height} alt={side.alt} loading="lazy" decoding="async" />
                    <span className={styles.zoom}>{x.answer.zoom}</span>
                  </a>
                  <figcaption>
                    <b>{side.label}</b>
                    <span>{side.what}</span>
                    <code>{side.citation}</code>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className={styles.note}>{x.answer.note}</p>
          </div>
        </div>
      </DepthStage>
    </section>
  );
}
