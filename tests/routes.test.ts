import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALES } from "../src/lib/i18n";
import { allViews, alternatesOf, isCountable, isPanelPath, ogImageOf, ogViews, pathOf, resolvePath, viewOfOgName } from "../src/lib/routes";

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

test("every indexed page has a share image whose name leads back to it", () => {
  for (const lang of LOCALES) {
    for (const view of ogViews()) {
      const name = ogImageOf(view, lang).split("/").pop()!;
      assert.equal(viewOfOgName(name), view);
    }
  }
  assert.equal(ogImageOf("situation:familia", "en"), "/og/en/situation-familia.png");
  assert.ok(!ogViews().includes("sent"));
});

test("only real addresses and home parts are counted", () => {
  assert.ok(isCountable("/", "pagina"));
  assert.ok(isCountable("/en/about", "pagina"));
  assert.ok(isCountable(pathOf("situation:familia", "es"), "pagina"));
  assert.ok(!isCountable("/status", "pagina"));
  assert.ok(!isCountable("/wp-admin", "pagina"));
  assert.ok(isCountable("/#situacoes", "secao"));
  assert.ok(isCountable("/en#ajuda", "secao"));
  assert.ok(!isCountable("/quem-sou#ajuda", "secao"));
  assert.ok(!isCountable("/#nada", "secao"));
});
