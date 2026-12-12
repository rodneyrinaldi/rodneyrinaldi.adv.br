/**
 * POST /api/contato: validates the message and sends ONE e-mail to the office (D-015). Nothing is stored
 * (no database, no file, and the message content is never logged).
 *
 * Environment (hosting settings, never in the repository):
 *   RESEND_API_KEY  key of the transactional e-mail service
 *   CONTACT_FROM    verified sender, e.g. "Site Rodney Rinaldi <site@rodneyrinaldi.adv.br>"
 *   CONTACT_TO      destination (default: the office e-mail in src/lib/site.ts)
 *
 * Works with JavaScript (fetch, JSON answer) and without it (form post, redirect to the page in the same language).
 */
import { NextResponse, type NextRequest } from "next/server";
import { MIN_FILL_SECONDS, readContactForm, validateContact, type ContactInput } from "@/lib/contact";
import { DEFAULT_LOCALE, LANGUAGE_NAME, isLocale, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { site } from "@/lib/site";

export const runtime = "nodejs";

// Simple per-instance rate limit: at most 5 messages per address in 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (recent.get(ip) ?? []).filter((x) => now - x < WINDOW_MS);
  list.push(now);
  recent.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(input: ContactInput, lang: Locale): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) {
    console.error("[contato] RESEND_API_KEY ou CONTACT_FROM ausente: e-mail não enviado.");
    return false;
  }
  const to = process.env.CONTACT_TO || site.contact.email;
  const lines = [`Nome: ${input.nome}`, `E-mail: ${input.email}`, `Telefone: ${input.telefone}`, `Idioma do site: ${LANGUAGE_NAME[lang]}`, "", input.mensagem];
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: input.email,
      subject: `Mensagem pelo site ${new URL(site.url).hostname}: ${input.nome}`,
      text: lines.join("\n"),
      html: `<p>${lines.map(escapeHtml).join("<br>")}</p>`,
    }),
  });
  // Sent only when the service accepts it and gives the message an id (D-058).
  const result = (await response.json().catch(() => ({}))) as { id?: string; name?: string; message?: string };
  if (!response.ok || !result.id) {
    // Only the service's status and error type: never the visitor's message or data.
    console.error(`[contato] Resend recusou o envio: ${response.status} ${result.name ?? ""} ${result.message ?? ""}`);
    return false;
  }
  return true;
}

export async function POST(request: NextRequest) {
  const wantsJson = request.headers.get("accept")?.includes("application/json");
  const form = await request.formData().catch(() => null);
  const rawLang = String(form?.get("lang") ?? "");
  const lang: Locale = isLocale(rawLang) ? rawLang : DEFAULT_LOCALE;
  const reply = (status: number, body: Record<string, unknown>, ok: boolean) =>
    wantsJson ? NextResponse.json(body, { status }) : NextResponse.redirect(new URL(pathOf(ok ? "sent" : "failed", lang), request.url), 303);

  if (!form) return reply(400, { ok: false, error: "invalid" }, false);
  const { input, honeypot, startedAt } = readContactForm(form);

  // Bots fill the invisible field or send too fast. Never a fake success (D-058): a person caught here (a
  // browser that autofilled the field) sees the error and can still write by e-mail.
  const tooFast = startedAt > 0 && Date.now() - startedAt < MIN_FILL_SECONDS * 1000;
  if (honeypot || tooFast) {
    console.error(`[contato] Envio barrado pela proteção contra robôs (${honeypot ? "campo invisível" : "rápido demais"}).`);
    return reply(422, { ok: false, error: "blocked" }, false);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return reply(429, { ok: false, error: "rate" }, false);

  const errors = validateContact(input, lang);
  if (Object.keys(errors).length > 0) return reply(422, { ok: false, errors }, false);

  try {
    if (!(await sendEmail(input, lang))) return reply(503, { ok: false, error: "unavailable" }, false);
  } catch (error) {
    console.error(`[contato] Falha de rede ao chamar o Resend: ${(error as Error).message}`);
    return reply(502, { ok: false, error: "send" }, false);
  }
  return reply(200, { ok: true }, true);
}
