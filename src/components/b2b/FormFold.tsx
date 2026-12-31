"use client";

import { ArrowRight, Check, Download, Mail } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { answerText, formatFilledAt, validateAnswers, type FormAnswers, type FormErrors, type FormField, type PublicForm } from "@/lib/forms";
import { pick } from "@/lib/i18n";
import { API, FORM_PARAM } from "@/lib/routes";
import { site } from "@/lib/site";
import { HONEYPOT } from "@/lib/contact";
import { t } from "@/lib/texts";
import styles from "./FormFold.module.css";

/**
 * The questionnaire fold of a B2B product or service page (D-055, D-064). Hidden by default: it renders nothing at all unless
 * the address carries ?form=<slug> naming a form that exists, is active and may open on this page.
 * The page itself stays a static page; the browser asks the server for the form. No links, no menus: only
 * the questions, the consent and the confirmation. On sending, the server returns the PDF it also e-mailed,
 * and the browser downloads those same bytes.
 */
export function FormFold({ pageId }: { pageId: string }) {
  const [form, setForm] = useState<PublicForm | null>(null);
  const [answers, setAnswers] = useState<FormAnswers>({});
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [receipt, setReceipt] = useState<{ url: string; name: string } | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get(FORM_PARAM);
    if (!slug) return;
    let alive = true;
    fetch(`${API.form(slug)}?page=${encodeURIComponent(pageId)}`, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? (r.json() as Promise<{ form?: PublicForm }>) : null))
      .then((body) => {
        if (!alive || !body?.form) return;
        const start: FormAnswers = {};
        for (const f of body.form.fields) {
          if (f.type === "number" && f.defaultValue !== undefined) start[f.id] = String(f.defaultValue);
          if (f.type === "options" && f.selection === "multiple") start[f.id] = [];
        }
        setAnswers(start);
        setStartedAt(Date.now());
        setForm(body.form);
        // A link to #formulario (the service page buttons) lands on the fold once it exists.
        if (window.location.hash === "#formulario") requestAnimationFrame(() => box.current?.scrollIntoView());
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [pageId]);

  // The receipt lives only in this tab's memory.
  useEffect(
    () => () => {
      if (receipt) URL.revokeObjectURL(receipt.url);
    },
    [receipt],
  );

  if (!form) return null;
  const lang = form.lang;
  const tr = (k: keyof typeof t) => pick(t[k] as readonly [string, string, string], lang);

  const set = (id: string, value: string | string[]) => setAnswers((a) => ({ ...a, [id]: value }));
  const toggle = (id: string, option: string, on: boolean) => {
    const list = (answers[id] as string[] | undefined) ?? [];
    set(id, on ? [...list, option] : list.filter((o) => o !== option));
  };

  const download = (r: { url: string; name: string }) => {
    const a = document.createElement("a");
    a.href = r.url;
    a.download = r.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form) return;
    const found = validateAnswers(form, answers);
    if (!consent) found.consent = tr("formErrConsent");
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => box.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setStatus("sending");
    const trap = (event.currentTarget.elements.namedItem(HONEYPOT) as HTMLInputElement | null)?.value ?? "";
    try {
      const response = await fetch(API.form(form.slug), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/pdf, application/json" },
        body: JSON.stringify({ page: pageId, answers, consent, [HONEYPOT]: trap, elapsedMs: startedAt > 0 ? Date.now() - startedAt : 0 }),
      });
      if (response.ok && response.headers.get("content-type")?.includes("application/pdf")) {
        const blob = await response.blob();
        const r = { url: URL.createObjectURL(blob), name: response.headers.get("x-form-file") ?? `${form.slug}.pdf` };
        setReceipt(r);
        setStatus("sent");
        download(r);
        return;
      }
      const body = (await response.json().catch(() => ({}))) as { errors?: FormErrors };
      if (body.errors) {
        setErrors(body.errors);
        setStatus("idle");
      } else setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  // When the server cannot send: a message from the visitor's own e-mail, to the office, with the answers.
  const mailto = () => {
    const lines = [
      form.title,
      `${tr("pdfFilledAt")} ${formatFilledAt(new Date(), lang)} (${tr("pdfTimeZone")})`,
      "",
      ...form.fields.map((f, i) => `${i + 1}. ${f.label}\n${answerText(f, answers[f.id], lang) ?? tr("pdfNoAnswer")}`),
    ];
    return `mailto:${site.contact.email}?subject=${encodeURIComponent(form.title)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  const invalid = (id: string) => (errors[id] ? { "aria-invalid": true as const, "aria-describedby": `formulario-erro-${id}` } : {});
  const error = (id: string) =>
    errors[id] ? (
      <p id={`formulario-erro-${id}`} className={styles.error}>
        {errors[id]}
      </p>
    ) : null;
  const optional = (f: FormField) => (f.required ? null : <span className={styles.optional}> ({tr("formOptional")})</span>);

  const control = (f: FormField) => {
    const id = `formulario-${f.id}`;
    const value = typeof answers[f.id] === "string" ? (answers[f.id] as string) : "";
    if (f.type === "options") {
      const chosen = Array.isArray(answers[f.id]) ? (answers[f.id] as string[]) : value ? [value] : [];
      return (
        <fieldset className={styles.field} key={f.id} {...invalid(f.id)} tabIndex={errors[f.id] ? -1 : undefined}>
          <legend className={styles.label}>
            {f.label}
            {optional(f)}
          </legend>
          <p className={styles.hint}>{f.description ?? tr(f.selection === "single" ? "formChooseOne" : "formChooseAny")}</p>
          <div className={styles.choices}>
            {f.options.map((option, i) => (
              <label key={option} className={styles.choice}>
                <input
                  type={f.selection === "single" ? "radio" : "checkbox"}
                  name={id}
                  id={`${id}-${i}`}
                  checked={chosen.includes(option)}
                  onChange={(e) => (f.selection === "single" ? set(f.id, option) : toggle(f.id, option, e.target.checked))}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {error(f.id)}
        </fieldset>
      );
    }
    const common = { id, name: id, value, required: f.required, onChange: (e: { target: { value: string } }) => set(f.id, e.target.value), ...invalid(f.id) };
    return (
      <div className={styles.field} key={f.id}>
        <label className={styles.label} htmlFor={id}>
          {f.label}
          {optional(f)}
        </label>
        {f.description && <p className={styles.hint}>{f.description}</p>}
        {f.type === "text" && f.variant === "long" ? (
          <textarea {...common} placeholder={f.placeholder} maxLength={3000} />
        ) : f.type === "text" ? (
          <input {...common} type={f.format === "email" ? "email" : "text"} autoComplete={f.format === "email" ? "email" : "off"} placeholder={f.placeholder} maxLength={200} />
        ) : f.type === "number" ? (
          <input {...common} type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step ?? 1} placeholder={f.placeholder} className={styles.short} />
        ) : (
          <input {...common} type="date" min={f.min} max={f.max} className={styles.short} />
        )}
        {error(f.id)}
      </div>
    );
  };

  return (
    <section ref={box} className={`band ${styles.fold}`} id="formulario" lang={lang} aria-labelledby="formulario-titulo">
      <div className="container">
        <div className={styles.card}>
          <p className={styles.eyebrow}>{tr("formEyebrow")}</p>
          <h2 id="formulario-titulo" className={styles.title}>
            {form.title}
          </h2>
          {form.description && <p className={styles.lead}>{form.description}</p>}

          {status === "sent" && receipt ? (
            <div className={styles.sent} role="status">
              <strong>
                <Check aria-hidden="true" width={18} height={18} /> {tr("formSentTitle")}
              </strong>
              <p>{tr("formSentText")}</p>
              <button type="button" className="btn" onClick={() => download(receipt)}>
                <Download aria-hidden="true" /> {tr("formDownloadAgain")}
              </button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              {form.fields.map(control)}
              <label className={styles.consent}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} {...invalid("consent")} />
                <span>{tr("formConsent")}</span>
              </label>
              {error("consent")}
              {/* Anti-spam: an invisible field for bots */}
              <div className={styles.trap} aria-hidden="true">
                <label>
                  {pick(t.fTrap, lang)}
                  <input name={HONEYPOT} tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="" data-bwignore="" data-form-type="other" />
                </label>
              </div>
              {Object.keys(errors).length > 0 && status === "idle" && (
                <p className={styles.error} role="alert">
                  {tr("formFixErrors")}
                </p>
              )}
              {status === "failed" && (
                <div className={styles.failed} role="alert">
                  <p className={styles.error}>{tr("formFailed")}</p>
                  {/* The visitor's own e-mail app, with the subject and the answers written in (D-055). */}
                  <button type="button" className="btn" onClick={() => (window.location.href = mailto())}>
                    <Mail aria-hidden="true" /> {pick(t.fOk, lang)}
                  </button>
                </div>
              )}
              <button className="btn btn-main" type="submit" disabled={status === "sending"}>
                {status === "sending" ? tr("formSending") : (form.submitLabel ?? tr("formSubmit"))} <ArrowRight aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
