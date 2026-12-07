import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALES } from "../src/lib/i18n";
import { allViews, alternatesOf, isPanelPath, pathOf, resolvePath } from "../src/lib/routes";

test("every view round-trips in every language", () => {
  for (const lang of LOCALES)
    for (const view of allViews()) assert.deepEqual(resolvePath(pathOf(view, lang)), { lang, view }, `${lang} ${view}`);
});

test("addresses are unique", () => {
  const all = LOCALES.flatMap((l) => allViews().map((v) => pathOf(v, l)));
  assert.equal(new Set(all).size, all.length);
});

test("prefixes and alternates", () => {
  assert.equal(pathOf("home", "pt"), "/");
  assert.equal(pathOf("home", "en"), "/en");
  assert.deepEqual(alternatesOf("about"), { pt: "/quem-sou", en: "/en/about", es: "/es/quien-soy" });
  assert.equal(resolvePath("/en/quem-sou"), null);
  assert.equal(resolvePath("/situacoes/x/y"), null);
});

test("panels", () => {
  assert.ok(isPanelPath("/es/situaciones/asunto-penal"));
  assert.ok(!isPanelPath("/mensagem-enviada"));
  assert.ok(!isPanelPath("/"));
});
