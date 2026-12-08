/**
 * Division simulator for a divorce or the end of a stable union (D-028): simplified Brazilian Civil Code
 * rules, adapted from the inheritance simulator of herdei.adv.br. Pure function, runs in the browser;
 * nothing typed by the visitor leaves the device. Any change to these rules needs the author's legal review.
 *
 * Three amounts describe the assets: what was acquired during the union (or, under separation of property,
 * what is in both names), what belongs only to the visitor and what belongs only to the other party.
 */

export type Regime = "parcial" | "universal" | "convencional" | "obrigatoria" | "naosei";

export type DivisionInput = {
  regime: Regime;
  /** Acquired during the union; under separação convencional, the assets in both names. */
  common: number;
  /** Only the visitor's: owned before, inherited or received as a gift (or in their name, under separation). */
  ownMine: number;
  /** Only the other party's, same meaning. */
  ownOther: number;
  /** Debts taken on by the couple for the family, subtracted before dividing. */
  debts: number;
};

export type Reason = "parcialShared" | "parcialOwn" | "naosei" | "universalAll" | "convencional" | "obrigatoria" | "debts";
export type Side = { half: number; own: number; total: number };
export type DivisionResult = { ok: true; total: number; mine: Side; other: Side; reasons: Reason[] } | { ok: false; reason: "empty" | "debtsExceed" };

/** "Não sei" is treated as comunhão parcial, the regime when nothing was chosen (CC art. 1.640 and 1.725). */
export function effectiveRegime(regime: Regime): Exclude<Regime, "naosei"> {
  return regime === "naosei" ? "parcial" : regime;
}

const clean = (n: number) => (Number.isFinite(n) ? Math.max(0, n) : 0);

export function divide(input: DivisionInput): DivisionResult {
  const regime = effectiveRegime(input.regime);
  const common = clean(input.common);
  const ownMine = clean(input.ownMine);
  const ownOther = clean(input.ownOther);
  const debts = clean(input.debts);
  if (common + ownMine + ownOther === 0) return { ok: false, reason: "empty" };

  const reasons: Reason[] = [];
  if (input.regime === "naosei") reasons.push("naosei");

  // What goes into the pool divided in half, and what stays with each one.
  let pool = common;
  let keepMine = ownMine;
  let keepOther = ownOther;
  if (regime === "universal") {
    pool = common + ownMine + ownOther;
    keepMine = 0;
    keepOther = 0;
    reasons.push("universalAll");
  } else if (regime === "convencional") {
    reasons.push("convencional");
  } else if (regime === "obrigatoria") {
    reasons.push("obrigatoria");
  } else {
    reasons.push("parcialShared", "parcialOwn");
  }

  if (debts > 0) {
    if (debts > pool) return { ok: false, reason: "debtsExceed" };
    pool -= debts;
    reasons.push("debts");
  }

  const half = pool / 2;
  const mine: Side = { half, own: keepMine, total: half + keepMine };
  const other: Side = { half, own: keepOther, total: half + keepOther };
  return { ok: true, total: mine.total + other.total, mine, other, reasons };
}
