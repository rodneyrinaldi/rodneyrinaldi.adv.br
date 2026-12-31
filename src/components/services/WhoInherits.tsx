"use client";

import { useState } from "react";
import type { ServiceText } from "@/lib/services";
import styles from "./ServiceLanding.module.css";

/**
 * "Who inherits in your family?" (D-064): the visitor picks what happened to the grandparents' son or
 * daughter and sees who inherits. Generations side by side on desktop, one under the other on phones. A
 * simple illustration; the real case comes from the first review.
 */
export function WhoInherits({ x }: { x: ServiceText["tree"] }) {
  const [pick, setPick] = useState(1);
  const childGone = pick !== 0;
  const childHeir = pick !== 1;
  const kidHeir = pick !== 0;
  const [bold, rest] = x.say[pick];
  const person = (name: string, sub: string, gone: boolean, heir: boolean) => (
    <div className={`${styles.person} ${gone ? styles.gone : ""} ${heir ? styles.heir : ""}`}>
      <b>{name}</b>
      <small>{sub}</small>
    </div>
  );
  return (
    <div className={styles.treeBox}>
      <h3 className={styles.treeHeading}>{x.heading}</h3>
      <p className="note">{x.lead}</p>
      <div className={styles.choice} role="group" aria-label={x.heading}>
        {x.choices.map((c, i) => (
          <button key={c} type="button" className="btn" aria-pressed={i === pick} onClick={() => setPick(i)}>
            {c}
          </button>
        ))}
      </div>
      <div className={styles.tree}>
        <div className={styles.gen}>{person(x.grand, x.grandSub, true, false)}</div>
        <span className={styles.link} aria-hidden="true" />
        <div className={styles.gen}>{person(x.child, x.childSub[pick], childGone, childHeir)}</div>
        <span className={styles.link} aria-hidden="true" />
        <div className={styles.gen}>
          {person(x.kid, x.kidSub, false, kidHeir)}
          {person(x.kid, x.kidSub, false, kidHeir)}
        </div>
      </div>
      <p className={styles.treeSay} aria-live="polite">
        <strong>{bold}</strong>
        {rest}
      </p>
    </div>
  );
}
