/**
 * Contact form rules (D-015). Shared by the browser form and the server route.
 * Nothing is stored: the server only sends one e-mail to the office.
 */
import { pick, type Locale } from "./i18n";
import { t } from "./texts";

export type ContactInput = { nome: string; email: string; telefone: string; mensagem: string; aceite: boolean };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

/** Minimum seconds between showing the form and sending it (bots are faster). */
export const MIN_FILL_SECONDS = 3;
export const MAX_MESSAGE = 3000;

/** Name of the invisible anti-bot field: not a name browsers autofill (D-058). */
export const HONEYPOT = "hp_extra";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactInput, lang: Locale): ContactErrors {
  const errors: ContactErrors = {};
  const nome = input.nome.trim();
  if (nome.length < 2 || nome.length > 120) errors.nome = pick(t.errName, lang);
  if (!EMAIL.test(input.email.trim()) || input.email.length > 200) errors.email = pick(t.errEmail, lang);
  // Brazilian numbers have 10 or 11 digits (13 with +55); foreign numbers up to 15 (E.164).
  const phone = input.telefone.replace(/\D/g, "");
  if (phone.length < 8 || phone.length > 15) errors.telefone = pick(t.errPhone, lang);
  const msg = input.mensagem.trim();
  if (msg.length < 10) errors.mensagem = pick(t.errShort, lang);
  if (msg.length > MAX_MESSAGE) errors.mensagem = pick(t.errLong, lang);
  if (!input.aceite) errors.aceite = pick(t.errConsent, lang);
  return errors;
}

/**
 * Anti-bot timing (D-059): the browser measures how long the form was open and sends only that duration, so
 * the visitor's clock never meets the server's (a clock a few seconds ahead made every message "too fast").
 * Missing or unreadable: not judged.
 */
export const DURATION_FIELD = "duracao";
export function filledTooFast(elapsedMs: number): boolean {
  return Number.isFinite(elapsedMs) && elapsedMs > 0 && elapsedMs < MIN_FILL_SECONDS * 1000;
}

export function readContactForm(form: FormData): { input: ContactInput; honeypot: string; elapsedMs: number } {
  const text = (k: string) => String(form.get(k) ?? "");
  return {
    input: { nome: text("nome"), email: text("email"), telefone: text("telefone"), mensagem: text("mensagem"), aceite: form.get("aceite") === "sim" },
    honeypot: text(HONEYPOT),
    elapsedMs: Number(text(DURATION_FIELD)) || 0,
  };
}
