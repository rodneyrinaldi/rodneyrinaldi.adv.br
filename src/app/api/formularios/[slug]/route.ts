/**
 * Questionnaires of the B2B product pages (D-055).
 *
 * GET  /api/formularios/<slug>?page=<product id>  the form, only if it exists, is active and may open on
 *      that product page; otherwise 404 with no detail, and the page shows nothing.
 * POST /api/formularios/<slug>  JSON { page, answers, consent, site, startedAt }: checks the answers, builds
 *      ONE PDF, sends it attached to the control e-mail (subject: the form's exact title) and only then
 *      returns the same bytes for the visitor's download. Nothing is stored and answers are never logged.
 *
 * Environment (hosting settings, never in the repository):
 *   RESEND_API_KEY  key of the transactional e-mail service (same as the contact form)
 *   CONTACT_FROM    verified sender (same as the contact form)
 *   FORMS_TO        control e-mail of the questionnaires (default: CONTACT_TO, then the office e-mail)
 */
import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { buildFormPdf } from "@/lib/form-pdf";
import { answerText, formatFilledAt, pdfFileName, publicForm, validateAnswers, type FormAnswers, type FormConfig } from "@/lib/forms";
import { formFor } from "@/lib/forms-store";
import { HONEYPOT, MIN_FILL_SECONDS } from "@/lib/contact";
import { pick } from "@/lib/i18n";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
const MAX_BODY = 200_000;

// Simple per-instance rate limit: at most 5 submissions per address in 10 minutes.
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

const notFound = () => NextResponse.json({ ok: false }, { status: 404, headers: NO_STORE });
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function GET(request: NextRequest, ctx: RouteContext<"/api/formularios/[slug]">) {
  const { slug } = await ctx.params;
  const form = formFor(slug, request.nextUrl.searchParams.get("page") ?? "");
  return form ? NextResponse.json({ ok: true, form: publicForm(form) }, { headers: NO_STORE }) : notFound();
}

/** Only the answers the form asks for, as text or lists of text. */
function readAnswers(form: FormConfig, raw: unknown): FormAnswers {
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const answers: FormAnswers = {};
  for (const field of form.fields) {
    const v = source[field.id];
    if (typeof v === "string") answers[field.id] = v;
    else if (typeof v === "number" && Number.isFinite(v)) answers[field.id] = String(v);
    else if (Array.isArray(v)) answers[field.id] = v.filter((x): x is string => typeof x === "string");
  }
  return answers;
}

async function sendControlCopy(form: FormConfig, answers: FormAnswers, page: string, filledAt: Date, pdf: Uint8Array, fileName: string, sha256: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) {
    console.error("[formularios] RESEND_API_KEY ou CONTACT_FROM ausente: e-mail não enviado.");
    return false;
  }
  const to = process.env.FORMS_TO || process.env.CONTACT_TO || site.contact.email;
  const lang = form.lang;
  const lines = [
    `${pick(t.pdfFilledAt, lang)} ${formatFilledAt(filledAt, lang)} (${pick(t.pdfTimeZone, lang)})`,
    `${new URL(site.url).hostname}${page}`,
    "",
    ...form.fields.map((f, i) => `${i + 1}. ${f.label}: ${answerText(f, answers[f.id], lang) ?? pick(t.pdfNoAnswer, lang)}`),
    "",
    `PDF: ${fileName}`,
    `SHA-256: ${sha256}`,
  ];
  const replyField = form.fields.find((f) => f.type === "text" && f.format === "email");
  const replyTo = replyField ? answerText(replyField, answers[replyField.id], lang) : null;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: form.title,
      text: lines.join("\n"),
      html: `<p>${lines.map(escapeHtml).join("<br>")}</p>`,
      attachments: [{ filename: fileName, content: Buffer.from(pdf).toString("base64") }],
    }),
  });
  // Sent only when the service accepts it and gives the message an id (D-058).
  const result = (await response.json().catch(() => ({}))) as { id?: string; name?: string; message?: string };
  if (!response.ok || !result.id) {
    // Only the service's status and error type: never the visitor's answers.
    console.error(`[formularios] Resend recusou o envio: ${response.status} ${result.name ?? ""} ${result.message ?? ""}`);
    return false;
  }
  return true;
}

export async function POST(request: NextRequest, ctx: RouteContext<"/api/formularios/[slug]">) {
  const { slug } = await ctx.params;
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return NextResponse.json({ ok: false, error: "invalid" }, { status: 413, headers: NO_STORE });
  const body = (await request.json().catch(() => null)) as ({ page?: unknown; answers?: unknown; consent?: unknown; startedAt?: unknown } & Record<string, unknown>) | null;
  if (!body) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400, headers: NO_STORE });
  const productId = typeof body.page === "string" ? body.page : "";
  const form = formFor(slug, productId);
  if (!form) return notFound();

  const answers = readAnswers(form, body.answers);
  const filledAt = new Date();
  const pdfReply = async () => {
    const pdf = await buildFormPdf(publicForm(form), answers, filledAt);
    const fileName = pdfFileName(form.slug, filledAt);
    const sha256 = createHash("sha256").update(pdf).digest("hex");
    try {
      const page = new URL(request.headers.get("referer") ?? site.url).pathname;
      if (!(await sendControlCopy(form, answers, page, filledAt, pdf, fileName, sha256))) return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503, headers: NO_STORE });
    } catch (error) {
      console.error(`[formularios] Falha de rede ao chamar o Resend: ${(error as Error).message}`);
      return NextResponse.json({ ok: false, error: "send" }, { status: 502, headers: NO_STORE });
    }
    return new NextResponse(Buffer.from(pdf), {
      status: 200,
      headers: { ...NO_STORE, "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${fileName}"`, "X-Form-File": fileName, "X-Form-Sha256": sha256 },
    });
  };

  // Bots fill the invisible field or send too fast. Never a fake success (D-058): the visitor sees the error.
  const startedAt = Number(body.startedAt) || 0;
  const trapped = typeof body[HONEYPOT] === "string" && body[HONEYPOT] !== "";
  if (trapped || (startedAt > 0 && Date.now() - startedAt < MIN_FILL_SECONDS * 1000)) {
    console.error(`[formularios] Envio barrado pela proteção contra robôs (${trapped ? "campo invisível" : "rápido demais"}).`);
    return NextResponse.json({ ok: false, error: "blocked" }, { status: 422, headers: NO_STORE });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate" }, { status: 429, headers: NO_STORE });

  const errors = validateAnswers(publicForm(form), answers);
  if (body.consent !== true) errors.consent = pick(t.formErrConsent, form.lang);
  if (Object.keys(errors).length > 0) return NextResponse.json({ ok: false, errors }, { status: 422, headers: NO_STORE });

  return pdfReply();
}
