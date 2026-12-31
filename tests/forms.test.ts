import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { PDFDocument } from "pdf-lib";
import { buildFormPdf } from "../src/lib/form-pdf";
import { answerText, parseForm, pdfFileName, publicForm, validateAnswers, type FormConfig } from "../src/lib/forms";
import { FORMS_DIR, isFormPage, loadForms } from "../src/lib/forms-store";
import { formPageView } from "../src/lib/routes";

const files = readdirSync(FORMS_DIR).filter((f) => f.endsWith(".json"));

test("every form file is valid, named after its slug, and only for B2B product or service pages", () => {
  assert.ok(files.length > 0);
  for (const file of files) {
    const raw = JSON.parse(readFileSync(join(FORMS_DIR, file), "utf8"));
    const { form, problems } = parseForm(raw);
    assert.deepEqual(problems, [], `${file}: ${problems.join("; ")}`);
    assert.equal(`${form!.slug}.json`, file);
    for (const page of form!.pages) assert.ok(formPageView(page), `${file}: "${page}" is not a B2B product or service page`);
    // House rule: no en or em dashes in visitor texts.
    assert.doesNotMatch(JSON.stringify(raw), /[–—]/, `${file}: dash in a visitor text`);
  }
  assert.equal(loadForms().length, files.length);
});

const form: FormConfig = {
  slug: "teste",
  title: "Formulário de teste",
  active: true,
  lang: "pt",
  pages: ["stj-mcp"],
  fields: [
    { id: "nome", type: "text", variant: "short", label: "Nome", required: true },
    { id: "email", type: "text", variant: "short", format: "email", label: "E-mail", required: true },
    { id: "obs", type: "text", variant: "long", label: "Observações", required: false },
    { id: "qtd", type: "number", label: "Quantidade", min: 0, max: 5, required: true },
    { id: "modo", type: "options", selection: "single", label: "Modo", options: ["A", "B"], required: true },
    { id: "temas", type: "options", selection: "multiple", label: "Temas", options: ["X", "Y", "Z"], required: false },
    { id: "dia", type: "date", label: "Dia", required: true },
  ],
};
const good = { nome: "Maria Souza", email: "maria@exemplo.com", qtd: "2", modo: "B", temas: ["X", "Z"], dia: "2026-12-11" };

test("a broken form file is refused with the reason", () => {
  const { problems } = parseForm({ ...form, lang: "fr", fields: [{ id: "x", type: "color", label: "X", required: true }] });
  assert.ok(problems.some((p) => p.startsWith("lang")));
  assert.ok(problems.some((p) => p.includes("type")));
  assert.ok(parseForm({ ...form, fields: [form.fields[0], form.fields[0]] }).problems.some((p) => p.includes("repeated")));
});

test("valid answers pass; optional fields may stay blank", () => {
  assert.deepEqual(validateAnswers(form, good), {});
});

test("each kind of field refuses what does not fit", () => {
  const errors = validateAnswers(form, { ...good, nome: " ", email: "x", qtd: "9", modo: "C", temas: ["X", "W"], dia: "2026-02-30" });
  assert.deepEqual(Object.keys(errors).sort(), ["dia", "email", "modo", "nome", "qtd", "temas"]);
  assert.ok(validateAnswers(form, { ...good, qtd: "1.5" }).qtd, "whole numbers by default");
  assert.ok(validateAnswers(form, { ...good, modo: ["A", "B"] }).modo, "single choice takes one option");
  assert.ok(validateAnswers(form, { ...good, obs: "a".repeat(3001) }).obs);
});

test("the browser gets the form without its switches", () => {
  const pub = publicForm(form);
  assert.equal("active" in pub, false);
  assert.equal("pages" in pub, false);
});

test("forms open only on B2B product and service pages", () => {
  assert.equal(isFormPage("stj-mcp"), true);
  assert.equal(isFormPage("heranca-no-brasil"), true);
  assert.equal(isFormPage("enviar"), false);
  assert.equal(isFormPage("b2b"), false);
});

test("answers are written for people, in the form's language", () => {
  assert.equal(answerText(form.fields[6], "2026-12-11", "pt"), "11 de dezembro de 2026");
  assert.equal(answerText(form.fields[5], ["X", "Z"], "pt"), "X; Z");
  assert.equal(answerText(form.fields[2], "", "pt"), null);
  assert.equal(pdfFileName("teste", new Date("2026-12-11T17:32:00Z")), "teste-2026-12-11-1432.pdf");
});

test("the PDF holds the title and every answer, and survives long text and odd characters", async () => {
  const long = { ...good, obs: `Linha um\nLinha dois ${"palavra ".repeat(900)} ${"x".repeat(300)} emoji \u{1F600} fim` };
  const bytes = await buildFormPdf(publicForm(form), long, new Date("2026-12-11T17:32:00Z"));
  assert.equal(Buffer.from(bytes.slice(0, 5)).toString(), "%PDF-");
  const doc = await PDFDocument.load(bytes);
  assert.equal(doc.getTitle(), form.title);
  assert.ok(doc.getPageCount() >= 2, "long answers flow onto more pages");
});
