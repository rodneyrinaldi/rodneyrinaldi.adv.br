/** Service pages (D-064, D-065): addresses, drafts, texts and their questionnaires. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadForms } from "../src/lib/forms-store";
import { LOCALES, pick } from "../src/lib/i18n";
import { pageMetadata } from "../src/lib/seo";
import { isIndexed, isFullPageView, isPanelPath, ogImageOf, ogViews, pathOf, resolvePath } from "../src/lib/routes";
import { isLiveService, services } from "../src/lib/services";
import { situationById } from "../src/lib/content";

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

test("service pages are full pages under the Representation panel, in every language", () => {
  for (const s of services)
    for (const lang of LOCALES) {
      const path = pathOf(`service:${s.id}`, lang);
      assert.ok(path.endsWith(`/${["representacao", "representation", "representacion"][LOCALES.indexOf(lang)]}/${pick(s.slug, lang)}`), path);
      assert.deepEqual(resolvePath(path), { lang, view: `service:${s.id}` });
      assert.ok(!isPanelPath(path));
      assert.ok(isFullPageView(`service:${s.id}`));
    }
  assert.equal(pathOf("service:heranca-no-brasil", "pt"), "/representacao/heranca-no-brasil");
  for (const lang of LOCALES) assert.ok(isPanelPath(pathOf("representation", lang)), "Representation is a panel, like B2B");
});

test("a draft service stays out of search engines; a published one is indexed", () => {
  for (const s of services) assert.equal(isIndexed(`service:${s.id}`), isLiveService(s), s.id);
});

test("service pages point search engines to English for other languages", () => {
  const meta = pageMetadata("service:heranca-no-brasil", "pt", "t", "d");
  assert.equal((meta.alternates?.languages as Record<string, string>)["x-default"], pathOf("service:heranca-no-brasil", "en"));
  const home = pageMetadata("home", "pt", "t", "d");
  assert.equal((home.alternates?.languages as Record<string, string>)["x-default"], pathOf("home", "pt"));
});

test("service texts are complete in the three languages, with no dash and no forbidden word", () => {
  for (const s of services) {
    assert.ok(situationById(s.situation), `${s.id}: unknown situation`);
    const counts = s.text.map((x) => strings(x).length);
    assert.ok(counts.every((c) => c === counts[0]), `${s.id}: same shape in every language`);
    for (const x of strings(s.text)) {
      assert.ok(x.trim().length > 0, `${s.id}: empty text`);
      assert.ok(!/[–—]/.test(x), `${s.id}: dash in "${x}"`);
      // OAB ethics: no "specialist", no guarantee.
      assert.ok(!/especialista|specialist|garant|guarantee/i.test(x), `${s.id}: forbidden word in "${x}"`);
    }
    for (const x of s.text) assert.equal(x.tree.choices.length, x.tree.say.length);
  }
});

test("each language opens its own questionnaire, active and allowed on the page", () => {
  const forms = loadForms();
  for (const s of services)
    for (const lang of LOCALES) {
      const f = forms.find((x) => x.slug === pick(s.forms, lang));
      assert.ok(f, `${s.id} ${lang}: no form`);
      assert.equal(f.lang, lang);
      assert.ok(f.pages.includes(s.id));
    }
});

test("Representation and every published service have their own share image", () => {
  const og = ogViews();
  assert.ok(og.includes("representation"));
  for (const s of services.filter(isLiveService)) {
    assert.ok(og.includes(`service:${s.id}`), s.id);
    for (const lang of LOCALES) assert.equal(ogImageOf(`service:${s.id}`, lang), `/og/${lang}/service-${s.id}.png`);
  }
});
