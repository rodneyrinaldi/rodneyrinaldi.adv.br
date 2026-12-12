/**
 * Reads the form files in src/content/forms (D-055). Server only: the browser never sees the list of
 * forms, only the one its link names, and only while it is active and allowed on that product page.
 * Files are read on each request, so a form switched on or off in the repository needs no code change.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parseForm, type FormConfig } from "./forms";
import { productById } from "./products";

// The files are shipped with the route by outputFileTracingIncludes in next.config.ts, so the bundler is told
// not to trace these reads (it would otherwise pull the whole project into the server code).
export const FORMS_DIR = join(/*turbopackIgnore: true*/ process.cwd(), "src", "content", "forms");

/** Every form file, checked; a broken file is reported and skipped (the tests reject it before deploy). */
export function loadForms(dir = FORMS_DIR): FormConfig[] {
  let files: string[] = [];
  try {
    files = readdirSync(/*turbopackIgnore: true*/ dir).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
  const forms: FormConfig[] = [];
  for (const file of files) {
    try {
      const { form, problems } = parseForm(JSON.parse(readFileSync(/*turbopackIgnore: true*/ join(/*turbopackIgnore: true*/ dir, file), "utf8")));
      if (form && `${form.slug}.json` === file) forms.push(form);
      else console.error(`[formularios] ${file} ignorado: ${problems.join("; ") || "o slug difere do nome do arquivo"}`);
    } catch (error) {
      console.error(`[formularios] ${file} ignorado: ${(error as Error).message}`);
    }
  }
  return forms;
}

/** Whether a B2B product id has a page of its own, the only pages where a form can open. */
export function isFormPage(productId: string): boolean {
  return !!productById(productId)?.landing;
}

/** The form a link names, if it exists, is active and may open on this product page; otherwise null. */
export function formFor(slug: string, productId: string): FormConfig | null {
  if (!isFormPage(productId)) return null;
  const form = loadForms().find((f) => f.slug === slug);
  return form && form.active && form.pages.includes(productId) ? form : null;
}
