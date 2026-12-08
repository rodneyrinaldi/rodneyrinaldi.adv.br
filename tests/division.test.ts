import assert from "node:assert/strict";
import { test } from "node:test";
import { divide, type DivisionInput } from "../src/lib/division";

const base: DivisionInput = { regime: "parcial", common: 600000, ownMine: 100000, ownOther: 200000, debts: 0 };

test("comunhão parcial: only what was acquired during the union is split", () => {
  const r = divide(base);
  assert.ok(r.ok);
  assert.deepEqual(r.mine, { half: 300000, own: 100000, total: 400000 });
  assert.deepEqual(r.other, { half: 300000, own: 200000, total: 500000 });
  assert.equal(r.total, 900000);
});

test("not knowing the regime counts as comunhão parcial", () => {
  const r = divide({ ...base, regime: "naosei" });
  assert.ok(r.ok);
  assert.equal(r.mine.total, 400000);
  assert.ok(r.reasons.includes("naosei"));
});

test("comunhão universal: everything is split", () => {
  const r = divide({ ...base, regime: "universal" });
  assert.ok(r.ok);
  assert.deepEqual(r.mine, { half: 450000, own: 0, total: 450000 });
  assert.equal(r.other.total, 450000);
});

test("separação convencional: only what is in both names is split", () => {
  const r = divide({ ...base, regime: "convencional" });
  assert.ok(r.ok);
  assert.equal(r.mine.total, 400000);
  assert.ok(r.reasons.includes("convencional"));
});

test("common debts are subtracted before dividing", () => {
  const r = divide({ ...base, debts: 100000 });
  assert.ok(r.ok);
  assert.equal(r.mine.half, 250000);
  assert.equal(r.total, 800000);
});

test("debts larger than what is split, and no assets, are reported", () => {
  assert.deepEqual(divide({ ...base, debts: 700000 }), { ok: false, reason: "debtsExceed" });
  assert.deepEqual(divide({ ...base, common: 0, ownMine: 0, ownOther: 0 }), { ok: false, reason: "empty" });
});
