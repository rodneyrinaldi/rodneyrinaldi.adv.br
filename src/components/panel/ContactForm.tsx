"use client";

import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { DURATION_FIELD, HONEYPOT, validateContact, type ContactErrors } from "@/lib/contact";
import { pick, type Locale } from "@/lib/i18n";
import { API, pathOf } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import styles from "./Panel.module.css";

/**
 * Message form (D-015). Posts to /api/contato; without JavaScript the browser posts normally and
 * lands on the "message sent" or "not sent" page of the same language.
 */
export function ContactForm({ lang }: { lang: Locale }) {
  // Set in the browser when the form appears, never at build time; only the duration goes to the server (D-059).
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sentForm = useRef<FormData | null>(null);
  const tr = (k: keyof typeof t) => pick(t[k] as readonly [string, string, string], lang);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const found = validateContact(
      {
        nome: String(form.get("nome") ?? ""),
        email: String(form.get("email") ?? ""),
        telefone: String(form.get("telefone") ?? ""),
        mensagem: String(form.get("mensagem") ?? ""),
        aceite: form.get("aceite") === "sim",
      },
      lang,
    );
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus("sending");
    sentForm.current = form;
    form.set(DURATION_FIELD, String(startedAt.current > 0 ? Date.now() - startedAt.current : 0));
    try {
      const response = await fetch(API.contact, { method: "POST", body: form, headers: { Accept: "application/json" } });
      const body = (await response.json().catch(() => ({ ok: false }))) as { ok: boolean; errors?: ContactErrors };
      // "Sent" only when the server confirms the e-mail went out (D-058).
      if (response.ok && body.ok === true) setStatus("sent");
      else {
        setErrors(body.errors ?? {});
        setStatus(body.errors ? "idle" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  // When the site cannot send: the visitor's own e-mail app, addressed to the office, with the message written in.
  const mailto = () => {
    const f = sentForm.current;
    const v = (k: string) => String(f?.get(k) ?? "").trim();
    const subject = `${pick(t.fMailSubject, lang)}: ${v("nome")}`;
    const body = [`${tr("fName")}: ${v("nome")}`, `${tr("fEmail")}: ${v("email")}`, `${tr("fPhone")}: ${v("telefone")}`, "", v("mensagem")].join("\n");
    return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (status === "sent") {
    return (
      <div className={styles.sent} role="status">
        <strong>
          <Check aria-hidden="true" width={18} height={18} /> {tr("fSentTitle")}
        </strong>
        <p>{tr("fSentText")}</p>
      </div>
    );
  }

  const field = (name: keyof ContactErrors) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `erro-${name}` } : {});
  const error = (name: keyof ContactErrors) =>
    errors[name] ? (
      <p id={`erro-${name}`} className={styles.fieldError}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form className={styles.form} action={API.contact} method="post" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="lang" value={lang} />
      <div className={styles.two}>
        <div className={styles.field}>
          <label htmlFor="f-nome">{tr("fName")}</label>
          <input id="f-nome" name="nome" autoComplete="name" required {...field("nome")} />
          {error("nome")}
        </div>
        <div className={styles.field}>
          <label htmlFor="f-email">{tr("fEmail")}</label>
          <input id="f-email" name="email" type="email" autoComplete="email" required {...field("email")} />
          {error("email")}
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="f-tel">{tr("fPhone")}</label>
        <input id="f-tel" name="telefone" type="tel" autoComplete="tel" required {...field("telefone")} />
        {error("telefone")}
      </div>
      <div className={styles.field}>
        <label htmlFor="f-msg">{tr("fMessage")}</label>
        <textarea id="f-msg" name="mensagem" required placeholder={tr("fPlaceholder")} {...field("mensagem")} />
        <p className={styles.hint}>{tr("fNoDocs")}</p>
        {error("mensagem")}
      </div>
      <label className={styles.consent}>
        <input type="checkbox" name="aceite" value="sim" required {...field("aceite")} />
        <span>
          {tr("fConsent")} <a href={pathOf("privacy", lang)}>{tr("fSeePolicy")}</a>.
        </span>
      </label>
      {error("aceite")}
      {/* Anti-spam: an invisible field for bots, and the time the form was shown */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          {tr("fTrap")}
          <input name={HONEYPOT} tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="" data-bwignore="" data-form-type="other" />
        </label>
      </div>
      {status === "failed" && (
        <div className={styles.failed} role="alert">
          <p className={styles.fieldError}>{tr("fFailed")}</p>
          <button type="button" className="btn" onClick={() => (window.location.href = mailto())}>
            {tr("fOk")}
          </button>
        </div>
      )}
      <button className="btn btn-main" type="submit" disabled={status === "sending"}>
        {status === "sending" ? tr("fSending") : tr("fSend")} <ArrowRight aria-hidden="true" />
      </button>
    </form>
  );
}
