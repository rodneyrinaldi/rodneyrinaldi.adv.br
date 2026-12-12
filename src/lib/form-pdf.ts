/**
 * The receipt of a filled-in form (D-055): one A4 PDF with the form's title, when it was filled in
 * (Brasília time) and every question with its answer, in the order of the form file. Built once on the
 * server; the same bytes go to the control e-mail and back to the visitor's download.
 *
 * Colors mirror the light theme of src/styles/tokens.css (--text, --text-soft, --petrol, --terracotta,
 * --line): a PDF cannot read CSS variables, as the share images (src/app/og). Fonts: the PDF standard
 * Helvetica, which covers every letter of Portuguese and Spanish; any other character becomes "?".
 */
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { answerText, formatFilledAt, LOCALE_TAG, type FormAnswers, type PublicForm } from "./forms";
import { pick } from "./i18n";
import { site } from "./site";
import { t } from "./texts";

const hex = (h: string) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const INK = hex("#1c2a30");
const SOFT = hex("#4e5d63");
const PETROL = hex("#1f5c6b");
const WARM = hex("#d4956a");
const LINE = hex("#dcdfdf");

const A4: [number, number] = [595.28, 841.89];
const MARGIN = 56;
const WIDTH = A4[0] - MARGIN * 2;
const FOOTER = 40;

/** Keeps only what the standard font can write. */
function writable(font: PDFFont, text: string): string {
  let out = "";
  for (const ch of text.normalize("NFC").replace(/\r\n?/g, "\n").replace(/\t/g, " ")) {
    if (ch === "\n") {
      out += ch;
      continue;
    }
    try {
      font.encodeText(ch);
      out += ch;
    } catch {
      out += "?";
    }
  }
  return out;
}

/** Breaks text into lines that fit the width; keeps the visitor's own line breaks. */
function wrap(font: PDFFont, size: number, text: string, width = WIDTH): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    let line = "";
    for (const word of paragraph.split(/ +/)) {
      const tryLine = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(tryLine, size) <= width) {
        line = tryLine;
        continue;
      }
      if (line) lines.push(line);
      // A word longer than the line is cut where it no longer fits.
      let rest = word;
      while (font.widthOfTextAtSize(rest, size) > width) {
        let cut = rest.length - 1;
        while (cut > 1 && font.widthOfTextAtSize(rest.slice(0, cut), size) > width) cut--;
        lines.push(rest.slice(0, cut));
        rest = rest.slice(cut);
      }
      line = rest;
    }
    lines.push(line);
  }
  return lines;
}

export async function buildFormPdf(form: PublicForm, answers: FormAnswers, filledAt: Date): Promise<Uint8Array> {
  const lang = form.lang;
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const italic = await pdf.embedFont(StandardFonts.HelveticaOblique);

  pdf.setTitle(writable(regular, form.title), { showInWindowTitleBar: true });
  pdf.setAuthor(`${site.author.name}, ${site.author.registration}`);
  pdf.setCreator(new URL(site.url).hostname);
  pdf.setProducer(new URL(site.url).hostname);
  pdf.setLanguage(LOCALE_TAG[lang]);
  pdf.setCreationDate(filledAt);
  pdf.setModificationDate(filledAt);

  let page: PDFPage = pdf.addPage(A4);
  let y = A4[1] - MARGIN;
  const newPage = () => {
    page = pdf.addPage(A4);
    y = A4[1] - MARGIN;
  };
  const write = (text: string, font: PDFFont, size: number, color = INK, gap = 1.35) => {
    for (const line of wrap(font, size, writable(font, text))) {
      if (y - size < MARGIN + FOOTER) newPage();
      y -= size;
      page.drawText(line, { x: MARGIN, y, size, font, color });
      y -= size * (gap - 1);
    }
  };
  const rule = (color = LINE, space = 14) => {
    y -= space / 2;
    page.drawLine({ start: { x: MARGIN, y }, end: { x: MARGIN + WIDTH, y }, thickness: 0.8, color });
    y -= space / 2;
  };

  // Header: the lawyer's name and registration, always visible (OAB ethics).
  write(`${site.author.name} · ${pick(t.pdfOffice, lang)} · ${site.author.registration}`, bold, 9.5, PETROL);
  rule(WARM, 18);
  write(form.title, bold, 18, PETROL, 1.25);
  if (form.description) {
    y -= 4;
    write(form.description, regular, 10.5, SOFT);
  }
  y -= 6;
  write(`${pick(t.pdfFilledAt, lang)} ${formatFilledAt(filledAt, lang)} (${pick(t.pdfTimeZone, lang)})`, regular, 10, INK);
  rule(LINE, 22);

  form.fields.forEach((field, i) => {
    // Keep a question with the start of its answer.
    if (y - 48 < MARGIN + FOOTER) newPage();
    write(`${i + 1}. ${field.label}`, bold, 10.5, INK, 1.3);
    y -= 3;
    const answer = answerText(field, answers[field.id], lang);
    if (answer === null) write(pick(t.pdfNoAnswer, lang), italic, 10.5, SOFT);
    else write(answer, regular, 11, INK, 1.4);
    y -= 12;
  });

  // Footer on every page: the site and the page count.
  const pages = pdf.getPages();
  const left = writable(regular, `${new URL(site.url).hostname} · ${site.author.name} · ${site.author.registration}`);
  pages.forEach((p, i) => {
    const right = `${pick(t.pdfPage, lang)} ${i + 1} ${pick(t.pdfOf, lang)} ${pages.length}`;
    p.drawLine({ start: { x: MARGIN, y: MARGIN + 18 }, end: { x: MARGIN + WIDTH, y: MARGIN + 18 }, thickness: 0.6, color: LINE });
    p.drawText(left, { x: MARGIN, y: MARGIN, size: 8.5, font: regular, color: SOFT });
    p.drawText(right, { x: MARGIN + WIDTH - regular.widthOfTextAtSize(right, 8.5), y: MARGIN, size: 8.5, font: regular, color: SOFT });
  });

  return pdf.save();
}
