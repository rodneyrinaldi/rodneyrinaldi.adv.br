/** The README lists every B2B product page, its install pages (D-063) and every questionnaire link (D-055), so the list stays current. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { loadForms } from "../src/lib/forms-store";
import { LOCALES } from "../src/lib/i18n";
import { landingProducts } from "../src/lib/products";
import { FORM_PARAM, formPageView, pathOf } from "../src/lib/routes";
import { services } from "../src/lib/services";
import { site } from "../src/lib/site";

const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

test("README links every product page in every language", () => {
  for (const p of landingProducts()) for (const lang of LOCALES) assert.ok(readme.includes(`${site.url}${pathOf(`product:${p.id}`, lang)})`), `${p.id} ${lang}`);
});

test("README lists every product's download and installation guide (D-063)", () => {
  for (const p of landingProducts()) {
    const install = p.landing?.install;
    if (!install) continue;
    assert.ok(readme.includes(install.download), `${p.id} download`);
    assert.ok(readme.includes(install.guide), `${p.id} guide`);
  }
});

test("README links every service page in every language (D-064)", () => {
  for (const s of services) for (const lang of LOCALES) assert.ok(readme.includes(`${site.url}${pathOf(`service:${s.id}`, lang)})`), `${s.id} ${lang}`);
});

test("README links every questionnaire on every page it may open on", () => {
  for (const f of loadForms())
    for (const page of f.pages) {
      const view = formPageView(page);
      assert.ok(view, page);
      const link = `${site.url}${pathOf(view, f.lang)}?${FORM_PARAM}=${f.slug}`;
      assert.ok(readme.includes(link), link);
    }
});
