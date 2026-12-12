/**
 * D-058: a form says "sent" only when the e-mail service really accepted the message. The routes are called
 * directly, with the call to Resend answered here (nothing leaves the machine).
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { NextRequest } from "next/server";
import { POST as contactPost } from "../src/app/api/contato/route";
import { POST as formPost } from "../src/app/api/formularios/[slug]/route";
import { HONEYPOT } from "../src/lib/contact";

process.env.RESEND_API_KEY = "re_test";
process.env.CONTACT_FROM = "Teste <t@exemplo.com>";
process.env.CONTACT_TO = "controle@exemplo.com";

const realFetch = globalThis.fetch;
function resendAnswers(status: number, body: object) {
  let calls = 0;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).startsWith("https://api.resend.com/")) {
      calls++;
      return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
    }
    return realFetch(input, init);
  }) as typeof fetch;
  return () => calls;
}
test.after(() => {
  globalThis.fetch = realFetch;
});

let ip = 0;
function contact(extra: Record<string, string> = {}) {
  const form = new FormData();
  for (const [k, v] of Object.entries({ lang: "pt", nome: "Maria Souza", email: "maria@exemplo.com", telefone: "(11) 99999-0000", mensagem: "Preciso de ajuda com um inventário.", aceite: "sim", duracao: "60000", ...extra })) form.set(k, v);
  return contactPost(new NextRequest("http://localhost/api/contato", { method: "POST", body: form, headers: { accept: "application/json", "x-forwarded-for": `10.0.0.${++ip}` } }));
}

const answers = { nome: "Ana", email: "ana@exemplo.com", tempo_claude_desktop: "Mais de 1 ano", frequencia_pesquisa_julgados: "Sempre", consumo_tokens: "Sim", conhece_mcp: "Sim, já uso", julgados_na_maquina: "Sim", julgados_no_claude: "Sim", disposicao_pagar: "Não pagaria", contribui_advocacia: "Sim" };
function questionnaire(extra: Record<string, unknown> = {}) {
  const body = JSON.stringify({ page: "stj-mcp", answers, consent: true, elapsedMs: 60_000, ...extra });
  const ctx = { params: Promise.resolve({ slug: "stj-mcp-pioneers" }) } as never;
  return formPost(new NextRequest("http://localhost/api/formularios/stj-mcp-pioneers", { method: "POST", body, headers: { "content-type": "application/json", "x-forwarded-for": `10.0.1.${++ip}` } }), ctx);
}

test("timing compares only the browser's own duration, never two clocks (D-059)", async () => {
  resendAnswers(200, { id: "abc" });
  // A visitor whose clock runs a minute ahead of the server: the duration is the same, so it is accepted.
  assert.equal((await contact({ duracao: "45000" })).status, 200);
  assert.equal((await questionnaire({ elapsedMs: 45_000, startedAt: Date.now() + 60_000 })).status, 200);
  // No duration at all (old page in a tab): not judged.
  const form = await contact({ duracao: "" });
  assert.equal(form.status, 200);
});

test("contact: sent only when Resend accepts and gives an id", async () => {
  resendAnswers(200, { id: "abc" });
  const ok = await contact();
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).ok, true);

  for (const [status, body] of [[200, {}], [403, { name: "validation_error", message: "domain not verified" }], [500, {}]] as const) {
    resendAnswers(status, body);
    const res = await contact();
    assert.notEqual(res.status, 200, `Resend ${status} ${JSON.stringify(body)}`);
    assert.equal((await res.json()).ok, false);
  }
});

test("contact: the anti-bot checks never fake a success", async () => {
  const calls = resendAnswers(200, { id: "abc" });
  for (const extra of [{ [HONEYPOT]: "https://spam.example" }, { duracao: "800" }]) {
    const res = await contact(extra);
    assert.equal(res.status, 422);
    assert.equal((await res.json()).ok, false);
  }
  assert.equal(calls(), 0);
});

test("questionnaire: PDF only after Resend accepts with an id; otherwise an error and no PDF", async () => {
  resendAnswers(200, { id: "abc" });
  const ok = await questionnaire();
  assert.equal(ok.status, 200);
  assert.equal(ok.headers.get("content-type"), "application/pdf");

  for (const [status, body] of [[200, {}], [403, { name: "validation_error" }]] as const) {
    resendAnswers(status, body);
    const res = await questionnaire();
    assert.notEqual(res.status, 200);
    assert.notEqual(res.headers.get("content-type"), "application/pdf");
  }

  const calls = resendAnswers(200, { id: "abc" });
  for (const extra of [{ [HONEYPOT]: "x" }, { elapsedMs: 800 }]) {
    const res = await questionnaire(extra);
    assert.equal(res.status, 422);
    assert.notEqual(res.headers.get("content-type"), "application/pdf");
  }
  assert.equal(calls(), 0);
});
