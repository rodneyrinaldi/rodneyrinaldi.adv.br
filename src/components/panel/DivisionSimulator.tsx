"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { divide, effectiveRegime, type DivisionInput, type Reason, type Regime } from "@/lib/division";
import { HTML_LANG, pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { t } from "@/lib/texts";
import styles from "./Simulator.module.css";

/** Division simulator form with a live result (D-028). Nothing typed leaves the device. */

type Key = keyof typeof t;

const REGIMES: { value: Regime; label: Key }[] = [
  { value: "parcial", label: "simRegimeParcial" },
  { value: "universal", label: "simRegimeUniversal" },
  { value: "convencional", label: "simRegimeConvencional" },
  { value: "obrigatoria", label: "simRegimeObrigatoria" },
  { value: "naosei", label: "simRegimeNaosei" },
];

const REASONS: Record<Reason, Key> = {
  naosei: "simReasonNaosei",
  parcialShared: "simReasonParcialShared",
  parcialOwn: "simReasonParcialOwn",
  universalAll: "simReasonUniversal",
  convencional: "simReasonConvencional",
  obrigatoria: "simReasonObrigatoria",
  debts: "simReasonDebts",
};

const digits = (s: string) => Number(s.replace(/\D/g, "") || 0);

function MoneyInput({ id, label, hint, value, format, onChange }: { id: string; label: string; hint?: string; value: number; format: (v: number) => string; onChange: (v: number) => void }) {
  const [text, setText] = useState(value ? format(value) : "");
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(digits(e.target.value));
        }}
        onBlur={() => setText(value ? format(value) : "")}
        aria-describedby={hint ? `${id}-hint` : undefined}
      />
      {hint && (
        <p className={styles.hint} id={`${id}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
}

export function DivisionSimulator({ lang }: { lang: Locale }) {
  const tr = (k: Key) => pick(t[k] as readonly [string, string, string], lang);
  const money = new Intl.NumberFormat(HTML_LANG[lang], { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  const format = (v: number) => money.format(v);
  const percent = new Intl.NumberFormat(HTML_LANG[lang], { style: "percent", maximumFractionDigits: 1 });

  const [input, setInput] = useState<DivisionInput>({ regime: "parcial", common: 600000, ownMine: 100000, ownOther: 200000, debts: 0 });
  const set = <K extends keyof DivisionInput>(key: K, value: DivisionInput[K]) => setInput((s) => ({ ...s, [key]: value }));
  const separation = effectiveRegime(input.regime) === "convencional";
  const result = divide(input);

  const segments = result.ok
    ? [
        { amount: result.mine.own, className: styles.mineOwn },
        { amount: result.mine.half, className: styles.mineHalf },
        { amount: result.other.half, className: styles.otherHalf },
        { amount: result.other.own, className: styles.otherOwn },
      ]
    : [];

  return (
    <div>
      <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.field}>
          <label htmlFor="sim-regime">{tr("simRegime")}</label>
          <select id="sim-regime" value={input.regime} onChange={(e) => set("regime", e.target.value as Regime)} aria-describedby="sim-regime-hint">
            {REGIMES.map((r) => (
              <option key={r.value} value={r.value}>
                {tr(r.label)}
              </option>
            ))}
          </select>
          <p className={styles.hint} id="sim-regime-hint">
            {tr("simRegimeHint")}
          </p>
        </div>
        <MoneyInput
          id="sim-common"
          label={tr(separation ? "simJoint" : "simCommon")}
          hint={separation ? undefined : tr("simCommonHint")}
          value={input.common}
          format={format}
          onChange={(v) => set("common", v)}
        />
        <div className={styles.two}>
          <MoneyInput id="sim-mine" label={tr(separation ? "simMineSep" : "simMine")} hint={separation ? undefined : tr("simOwnHint")} value={input.ownMine} format={format} onChange={(v) => set("ownMine", v)} />
          <MoneyInput id="sim-other" label={tr(separation ? "simOtherSep" : "simOther")} hint={separation ? undefined : tr("simOwnHint")} value={input.ownOther} format={format} onChange={(v) => set("ownOther", v)} />
        </div>
        <MoneyInput id="sim-debts" label={tr("simDebts")} hint={tr("simDebtsHint")} value={input.debts} format={format} onChange={(v) => set("debts", v)} />
      </form>

      <div className={styles.result} aria-live="polite">
        {!result.ok ? (
          <p className={styles.notice}>{tr(result.reason === "empty" ? "simEmpty" : "simDebtsExceed")}</p>
        ) : (
          <>
            <h3>{tr("simHow")}</h3>
            <div className={styles.bar} aria-hidden="true">
              {segments.map((s, i) => (s.amount > 0 ? <span key={i} className={s.className} style={{ flex: s.amount }} /> : null))}
            </div>
            <ul className={styles.sides}>
              {[
                { who: tr("simYou"), side: result.mine, own: styles.mineOwn, half: styles.mineHalf },
                { who: tr("simOtherParty"), side: result.other, own: styles.otherOwn, half: styles.otherHalf },
              ].map(({ who, side, own, half }) => (
                <li key={who}>
                  <div className={styles.sideHead}>
                    <b>{who}</b>
                    <span className={styles.amount}>
                      <b>{format(side.total)}</b>
                      <small>{percent.format(result.total ? side.total / result.total : 0)}</small>
                    </span>
                  </div>
                  <ul className={styles.parts}>
                    {side.half > 0 && (
                      <li>
                        <i className={half} aria-hidden="true" />
                        <span>{tr("simHalf")}</span>
                        <span>{format(side.half)}</span>
                      </li>
                    )}
                    {side.own > 0 && (
                      <li>
                        <i className={own} aria-hidden="true" />
                        <span>{tr("simOwn")}</span>
                        <span>{format(side.own)}</span>
                      </li>
                    )}
                  </ul>
                </li>
              ))}
            </ul>
            <h3>{tr("simWhy")}</h3>
            <ul className={styles.reasons}>
              {result.reasons.map((r) => (
                <li key={r}>{tr(REASONS[r])}</li>
              ))}
            </ul>
            <p className={styles.notice}>{tr("simDisclaimer")}</p>
          </>
        )}
        <a href={pathOf("help", lang)} className={`btn btn-main ${styles.cta}`}>
          <MessageCircle aria-hidden="true" /> {tr("simCta")}
        </a>
      </div>
    </div>
  );
}
