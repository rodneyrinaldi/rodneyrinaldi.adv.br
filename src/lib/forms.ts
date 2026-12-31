/**
 * Questionnaires opened by a link on the B2B product pages (D-055) and the service pages (D-064). Each form is a JSON file in
 * src/content/forms/<slug>.json; this module holds its shape, the check of a file and the check of the
 * answers, shared by the browser fold and the server route. Nothing is stored: the server builds one PDF,
 * sends it to the control e-mail and hands the same file back to the visitor.
 */
import { pick, type Locale, isLocale } from "./i18n";
import { t } from "./texts";

type FieldBase = { id: string; label: string; description?: string; required: boolean };
export type TextField = FieldBase & { type: "text"; variant: "short" | "long"; format?: "email"; placeholder?: string };
export type NumberField = FieldBase & { type: "number"; min?: number; max?: number; step?: number; defaultValue?: number; placeholder?: string };
export type OptionsField = FieldBase & { type: "options"; selection: "single" | "multiple"; options: string[] };
export type DateField = FieldBase & { type: "date"; min?: string; max?: string };
export type FormField = TextField | NumberField | OptionsField | DateField;

export type FormConfig = {
  slug: string;
  title: string;
  description?: string;
  active: boolean;
  /** Language of the form's own texts; the fold's fixed texts and the PDF follow it. */
  lang: Locale;
  /** Ids of the B2B products or services whose page may show the form; only those pages can (D-055, D-064). */
  pages: string[];
  submitLabel?: string;
  fields: FormField[];
};

/** What the browser receives: the form without the switches that only the server needs. */
export type PublicForm = Omit<FormConfig, "active" | "pages">;

/** One answer per field id: text for text, number and date fields; a list for options. */
export type FormAnswers = Record<string, string | string[]>;
export type FormErrors = Record<string, string>;

export const FORM_LIMITS = { short: 200, long: 3000, slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/, fieldId: /^[a-z][a-z0-9_]*$/ };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

export function isIsoDate(value: string): boolean {
  if (!ISO_DATE.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

/** Checks a form file. Returns the form, or the list of problems (used by the loader and the tests). */
export function parseForm(raw: unknown): { form: FormConfig; problems: [] } | { form: null; problems: string[] } {
  const problems: string[] = [];
  const o = (raw ?? {}) as Record<string, unknown>;
  if (!isText(o.slug) || !FORM_LIMITS.slug.test(o.slug)) problems.push("slug: use lowercase letters, digits and hyphens");
  if (!isText(o.title)) problems.push("title: required");
  if (o.description !== undefined && typeof o.description !== "string") problems.push("description: must be text");
  if (typeof o.active !== "boolean") problems.push("active: true or false");
  if (typeof o.lang !== "string" || !isLocale(o.lang)) problems.push("lang: pt, en or es");
  if (!Array.isArray(o.pages) || o.pages.length === 0 || !o.pages.every(isText)) problems.push("pages: list of B2B product or service ids");
  if (o.submitLabel !== undefined && !isText(o.submitLabel)) problems.push("submitLabel: must be text");
  if (!Array.isArray(o.fields) || o.fields.length === 0) problems.push("fields: at least one field");
  const ids = new Set<string>();
  for (const [i, f] of (Array.isArray(o.fields) ? o.fields : []).entries()) {
    const at = `fields[${i}]`;
    const x = (f ?? {}) as Record<string, unknown>;
    if (!isText(x.id) || !FORM_LIMITS.fieldId.test(x.id)) problems.push(`${at}.id: lowercase letters, digits and _`);
    else if (ids.has(x.id)) problems.push(`${at}.id: repeated "${x.id}"`);
    else ids.add(x.id);
    if (!isText(x.label)) problems.push(`${at}.label: required`);
    if (typeof x.required !== "boolean") problems.push(`${at}.required: true or false`);
    if (x.type === "text") {
      if (x.variant !== "short" && x.variant !== "long") problems.push(`${at}.variant: short or long`);
      if (x.format !== undefined && x.format !== "email") problems.push(`${at}.format: only "email"`);
    } else if (x.type === "number") {
      for (const k of ["min", "max", "step", "defaultValue"]) if (x[k] !== undefined && !isNum(x[k])) problems.push(`${at}.${k}: must be a number`);
      if (isNum(x.min) && isNum(x.max) && x.min > x.max) problems.push(`${at}: min above max`);
      if (isNum(x.step) && x.step <= 0) problems.push(`${at}.step: above zero`);
    } else if (x.type === "options") {
      if (x.selection !== "single" && x.selection !== "multiple") problems.push(`${at}.selection: single or multiple`);
      if (!Array.isArray(x.options) || x.options.length < 2 || !x.options.every(isText)) problems.push(`${at}.options: at least two`);
      else if (new Set(x.options).size !== x.options.length) problems.push(`${at}.options: repeated option`);
    } else if (x.type === "date") {
      for (const k of ["min", "max"]) if (x[k] !== undefined && !(typeof x[k] === "string" && isIsoDate(x[k] as string))) problems.push(`${at}.${k}: date as YYYY-MM-DD`);
    } else problems.push(`${at}.type: text, number, options or date`);
  }
  return problems.length ? { form: null, problems } : { form: o as unknown as FormConfig, problems: [] };
}

export function publicForm(form: FormConfig): PublicForm {
  const { active: _active, pages: _pages, ...rest } = form;
  return rest;
}

/** The number typed by the visitor, accepting a comma as the decimal mark. */
export function readNumber(value: string): number | null {
  const v = value.trim().replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(v)) return null;
  return Number(v);
}

/** Checks the answers against the form; messages in the form's language. */
export function validateAnswers(form: PublicForm, answers: FormAnswers): FormErrors {
  const lang = form.lang;
  const errors: FormErrors = {};
  for (const field of form.fields) {
    const raw = answers[field.id];
    const list = Array.isArray(raw) ? raw : raw === undefined || raw === "" ? [] : [raw];
    const value = typeof raw === "string" ? raw.trim() : "";
    const empty = field.type === "options" ? list.length === 0 : value === "";
    if (empty) {
      if (field.required) errors[field.id] = pick(field.type === "options" ? t.formErrChoose : t.formErrRequired, lang);
      continue;
    }
    if (field.type === "text") {
      if (Array.isArray(raw)) errors[field.id] = pick(t.formErrRequired, lang);
      else if (value.length > (field.variant === "long" ? FORM_LIMITS.long : FORM_LIMITS.short)) errors[field.id] = pick(t.formErrLong, lang);
      else if (field.format === "email" && !EMAIL.test(value)) errors[field.id] = pick(t.errEmail, lang);
    } else if (field.type === "number") {
      const n = typeof raw === "string" ? readNumber(raw) : null;
      const step = field.step ?? 1;
      const base = field.min ?? 0;
      const offStep = n !== null && Math.abs((n - base) / step - Math.round((n - base) / step)) > 1e-9;
      if (n === null || offStep || (field.min !== undefined && n < field.min) || (field.max !== undefined && n > field.max)) {
        errors[field.id] =
          field.min !== undefined && field.max !== undefined
            ? `${pick(t.formErrNumberRange, lang)} ${field.min} ${pick(t.formAnd, lang)} ${field.max}.`
            : pick(t.formErrNumber, lang);
      }
    } else if (field.type === "date") {
      if (typeof raw !== "string" || !isIsoDate(value) || (field.min && value < field.min) || (field.max && value > field.max)) errors[field.id] = pick(t.formErrDate, lang);
    } else {
      const known = list.every((v) => field.options.includes(v)) && new Set(list).size === list.length;
      if (!known || (field.selection === "single" && list.length > 1)) errors[field.id] = pick(t.formErrChoose, lang);
    }
  }
  return errors;
}

/** The answer as it is written in the PDF and the e-mail, or null when the field was left blank. */
export function answerText(field: FormField, raw: string | string[] | undefined, lang: Locale): string | null {
  const list = Array.isArray(raw) ? raw : raw ? [raw] : [];
  if (list.length === 0 || list.every((v) => v.trim() === "")) return null;
  if (field.type === "date") return formatDate(list[0], lang);
  if (field.type === "number") {
    const n = readNumber(list[0]);
    return n === null ? list[0] : new Intl.NumberFormat(LOCALE_TAG[lang]).format(n);
  }
  if (field.type === "options") return list.join("; ");
  return list[0].trim();
}

export const LOCALE_TAG: Record<Locale, string> = { pt: "pt-BR", en: "en-GB", es: "es" };

export function formatDate(iso: string, lang: Locale): string {
  if (!isIsoDate(iso)) return iso;
  return new Intl.DateTimeFormat(LOCALE_TAG[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

/** When the form was filled in, on Brasília time: "11 de dezembro de 2026 às 14:32". */
export function formatFilledAt(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(LOCALE_TAG[lang], { dateStyle: "long", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(date);
}

/** Name of the downloaded and attached file: "participacao-evento-2026-12-11-1432.pdf". */
export function pdfFileName(slug: string, date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "America/Sao_Paulo" })
    .formatToParts(date)
    .reduce<Record<string, string>>((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  return `${slug}-${parts.year}-${parts.month}-${parts.day}-${parts.hour}${parts.minute}.pdf`;
}
