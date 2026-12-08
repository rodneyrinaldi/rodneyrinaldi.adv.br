/**
 * POST /api/acesso: counts one page, panel or home part reached (D-024). Always answers 204, so a counting
 * problem never shows up for the visitor. Stores no IP, cookie or identifier: only the address, the kind of
 * device and the origin domain. Only production builds count, so local development does not pollute the data.
 */
import type { NextRequest } from "next/server";
import { analyticsEnabled, recordVisit } from "@/lib/analytics";
import { isCountable } from "@/lib/routes";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const done = () => new Response(null, { status: 204 });
const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|slack|discord|linkedin|curl|wget|python|headless|lighthouse/i;
const MOBILE = /mobi|android|iphone|ipad/i;

// Simple per-instance limit: at most 120 counts per network address per 10 minutes (the address is not stored).
const WINDOW_MS = 10 * 60 * 1000;
const recent = new Map<string, number[]>();
function tooMany(ip: string): boolean {
  const now = Date.now();
  const list = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  recent.set(ip, list);
  return list.length > 120;
}

function originOf(referrer: unknown): string | null {
  if (typeof referrer !== "string" || !referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    return host === new URL(site.url).hostname || host === "localhost" ? null : host.slice(0, 100);
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "production" || !analyticsEnabled()) return done();
  const agent = request.headers.get("user-agent") ?? "";
  if (!agent || BOTS.test(agent)) return done();
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(ip)) return done();

  const body = (await request.json().catch(() => null)) as { caminho?: unknown; tipo?: unknown; origem?: unknown } | null;
  const tipo = body?.tipo === "secao" ? "secao" : "pagina";
  const caminho = typeof body?.caminho === "string" ? body.caminho.slice(0, 200) : "";
  if (!caminho || !isCountable(caminho, tipo)) return done();

  try {
    await recordVisit({ caminho, tipo, aparelho: MOBILE.test(agent) ? "celular" : "computador", origem: originOf(body?.origem) });
  } catch (error) {
    console.error(`[acessos] Network failure while recording: ${(error as Error).message}`);
  }
  return done();
}
