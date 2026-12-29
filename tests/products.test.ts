import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALES, pick } from "../src/lib/i18n";
import { SOON_SLUG, isLive, landingProducts, products } from "../src/lib/products";
import { isIndexed, isPanelPath, pathOf, resolvePath } from "../src/lib/routes";

/** Every string inside a value, however nested. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

test("every product is for the legal market (D-042)", () => {
  for (const p of products) assert.ok(p.audience.length > 0, p.id);
});

test("ids and slugs are unique and never clash with the coming soon page", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const p of products) for (const lang of LOCALES) assert.notEqual(p.slug, pick(SOON_SLUG, lang), p.id);
});

test("texts are complete in the three languages, with no dash character", () => {
  for (const p of products) {
    const sets = [p.text, ...(p.landing ? [p.landing.text] : [])];
    for (const tr of sets) {
      assert.equal(tr.length, 3, p.id);
      const counts = tr.map((x) => strings(x).length);
      assert.ok(counts.every((c) => c === counts[0]), `${p.id}: same shape in every language`);
      for (const s of strings(tr)) {
        assert.ok(s.trim().length > 0, `${p.id}: empty text`);
        assert.ok(!/[–—]/.test(s), `${p.id}: dash in "${s}"`);
      }
    }
  }
});

test("product pages and coming soon are full pages under /b2b, the B2B list is a panel", () => {
  for (const lang of LOCALES) {
    assert.ok(isPanelPath(pathOf("b2b", lang)));
    assert.ok(pathOf("soon", lang).endsWith(`/b2b/${pick(SOON_SLUG, lang)}`));
    assert.ok(!isPanelPath(pathOf("soon", lang)));
    for (const p of landingProducts()) {
      const path = pathOf(`product:${p.id}`, lang);
      assert.ok(path.endsWith(`/b2b/${p.slug}`), path);
      assert.ok(!isPanelPath(path));
      assert.deepEqual(resolvePath(path), { lang, view: `product:${p.id}` });
    }
  }
  assert.equal(pathOf("product:stj-mcp", "pt"), "/b2b/stj-mcp");
  assert.equal(resolvePath("/b2b/enviar"), null, "no page of its own yet (D-045)");
});

test("install pages are https links outside this site (D-063)", () => {
  for (const p of products) {
    const install = p.landing?.install;
    if (!install) continue;
    for (const url of [install.download, install.guide]) {
      const u = new URL(url);
      assert.equal(u.protocol, "https:", url);
      assert.notEqual(u.hostname, "rodneyrinaldi.adv.br", url);
    }
  }
  assert.ok(products.find((p) => p.id === "stj-mcp")?.landing?.install, "stj-mcp has its download and guide");
});

test("only published product pages are indexed", () => {
  for (const p of landingProducts()) assert.equal(isIndexed(`product:${p.id}`), isLive(p), p.id);
  assert.ok(isIndexed("b2b"));
  assert.ok(isIndexed("soon"));
});
