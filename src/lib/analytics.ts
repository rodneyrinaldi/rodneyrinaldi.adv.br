/**
 * Visit counting (D-024): records one anonymous row per page, panel or home part reached, and reads the
 * totals for /status. Talks to Supabase's REST API from the server only, with the secret key; the browser
 * never sees it. No IP, cookie or identifier is stored. Without the environment variables it does nothing.
 * Same model as herdei.adv.br (its D-028), in its own schema.
 *
 * Environment: SUPABASE_URL, SUPABASE_SECRET_KEY, SUPABASE_SCHEMA (default "advogadorodneyrinaldi").
 */
import "server-only";

export type Visit = { caminho: string; tipo: "pagina" | "secao"; aparelho: "celular" | "computador"; origem: string | null };

export type PathTotal = {
  caminho: string;
  tipo: "pagina" | "secao";
  total: number;
  ultimos_30_dias: number;
  ultimos_7_dias: number;
  no_celular: number;
  ultimo_acesso: string;
};
export type DayTotal = { dia: string; total: number; no_celular: number };
export type OriginTotal = { origem: string; total: number };

function config() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return { url: url.replace(/\/$/, ""), key, schema: process.env.SUPABASE_SCHEMA || "advogadorodneyrinaldi" };
}

export function analyticsEnabled(): boolean {
  return config() !== null;
}

export async function recordVisit(visit: Visit): Promise<void> {
  const c = config();
  if (!c) return;
  const response = await fetch(`${c.url}/rest/v1/acessos`, {
    method: "POST",
    headers: {
      apikey: c.key,
      Authorization: `Bearer ${c.key}`,
      "Content-Type": "application/json",
      "Content-Profile": c.schema,
      Prefer: "return=minimal",
    },
    body: JSON.stringify(visit),
    cache: "no-store",
  });
  if (!response.ok) console.error(`[acessos] Supabase refused the row: ${response.status} ${(await response.text()).slice(0, 200)}`);
}

async function read<T>(view: string, query: string): Promise<T[]> {
  const c = config();
  if (!c) return [];
  const response = await fetch(`${c.url}/rest/v1/${view}?${query}`, {
    headers: { apikey: c.key, Authorization: `Bearer ${c.key}`, "Accept-Profile": c.schema },
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Supabase ${view}: ${response.status} ${(await response.text()).slice(0, 200)}`);
  return (await response.json()) as T[];
}

/** Everything /status shows, in three small queries. */
export async function readStats() {
  const [paths, days, origins] = await Promise.all([
    read<PathTotal>("resumo", "select=*&order=total.desc"),
    read<DayTotal>("por_dia", "select=*&order=dia.desc&limit=30"),
    read<OriginTotal>("origens", "select=*&order=total.desc&limit=10"),
  ]);
  return { paths, days, origins };
}
