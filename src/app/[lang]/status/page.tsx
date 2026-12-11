import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { resolveView } from "@/components/panel/views";
import { analyticsEnabled, readStats } from "@/lib/analytics";
import { LANGUAGE_NAME, LOCALES, pick, type Locale } from "@/lib/i18n";
import { HOME_SECTIONS, allViews, resolvePath, type View } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import styles from "./status.module.css";

/**
 * /status: usage numbers for the author (D-024), same model as herdei.adv.br. Open to anyone who has the
 * address, but only in Portuguese, not linked, not in the sitemap and not indexed. Reads the totals from
 * Supabase on every visit. Each page is shown once, adding up its three languages.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Estatísticas de uso", robots: { index: false, follow: false } };

const number = new Intl.NumberFormat("pt-BR");
const percent = (part: number, whole: number) => (whole > 0 ? `${Math.round((part / whole) * 100)}%` : "0%");
const shortDate = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "UTC" });
const todayInBrazil = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());

function labelOf(view: View): string {
  if (view === "home") return "Início";
  if (view === "sent") return pick(t.sentPageTitle, "pt");
  if (view === "failed") return pick(t.errorPageTitle, "pt");
  const kind = view.split(":")[0];
  const title = resolveView(view, "pt")?.title ?? view;
  if (kind === "situation") return `Situação · ${title}`;
  if (kind === "reading") return `Leitura · ${title}`;
  if (kind === "advisory" && view.includes(":")) return title;
  if (kind === "soon") return `B2B · ${title}`;
  if (kind === "product") return `B2B · ${resolveView(view, "pt")?.crumbs.at(-1)?.label ?? view}`;
  return title;
}

type ViewTotal = { view: View; total: number; last30: number; phone: number; byLang: Record<Locale, number> };

function Bar({ value, max }: { value: number; max: number }) {
  return <span className={styles.bar} style={{ "--share": max > 0 ? value / max : 0 } as CSSProperties} aria-hidden="true" />;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <section className={`container ${styles.page}`}>
      <p className={styles.eyebrow}>{site.url.replace("https://", "")}</p>
      <h1>Estatísticas de uso</h1>
      {children}
    </section>
  );
}

export default async function StatusPage({ params }: PageProps<"/[lang]/status">) {
  const { lang } = await params;
  if (lang !== "pt") notFound();

  if (!analyticsEnabled()) {
    return (
      <Shell>
        <p className={styles.note}>A contagem de acessos está desligada: faltam as variáveis do Supabase.</p>
      </Shell>
    );
  }

  let stats: Awaited<ReturnType<typeof readStats>>;
  try {
    stats = await readStats();
  } catch (error) {
    console.error(`[status] ${(error as Error).message}`);
    return (
      <Shell>
        <p className={styles.note}>Não foi possível ler os números agora. O motivo está nos registros do servidor ([status]).</p>
      </Shell>
    );
  }

  // Pages: each address goes back to its view and language; the three languages of a view add up.
  const byView = new Map<View, ViewTotal>();
  const byLang: Record<Locale, number> = { pt: 0, en: 0, es: 0 };
  for (const p of stats.paths) {
    if (p.tipo !== "pagina") continue;
    const found = resolvePath(p.caminho);
    if (!found) continue;
    const row = byView.get(found.view) ?? { view: found.view, total: 0, last30: 0, phone: 0, byLang: { pt: 0, en: 0, es: 0 } };
    row.total += p.total;
    row.last30 += p.ultimos_30_dias;
    row.phone += p.no_celular;
    row.byLang[found.lang] += p.total;
    byLang[found.lang] += p.total;
    byView.set(found.view, row);
  }
  const pages = [...byView.values()].sort((a, b) => b.total - a.total);
  const allPages = stats.paths.filter((p) => p.tipo === "pagina");
  const total = allPages.reduce((sum, p) => sum + p.total, 0);
  const last30 = allPages.reduce((sum, p) => sum + p.ultimos_30_dias, 0);
  const last7 = allPages.reduce((sum, p) => sum + p.ultimos_7_dias, 0);
  const onPhone = allPages.reduce((sum, p) => sum + p.no_celular, 0);
  const today = stats.days.find((d) => d.dia === todayInBrazil())?.total ?? 0;

  // Home parts: "/#situacoes", "/en#situacoes" and "/es#situacoes" add up.
  const reached = new Map<string, number>();
  for (const p of stats.paths) {
    if (p.tipo !== "secao") continue;
    const id = p.caminho.split("#")[1];
    reached.set(id, (reached.get(id) ?? 0) + p.total);
  }
  const homeViews = byView.get("home")?.total ?? 0;

  const neverVisited = allViews().filter((v) => !byView.has(v) && v !== "sent" && v !== "failed");
  const leastVisited = [...pages].sort((a, b) => a.total - b.total).slice(0, 5);
  const maxDay = Math.max(1, ...stats.days.map((d) => d.total));
  const maxPage = Math.max(1, ...pages.map((p) => p.total));
  const maxOrigin = Math.max(1, ...stats.origins.map((o) => o.total));
  const originTotal = stats.origins.reduce((s, x) => s + x.total, 0);

  const languages = (r: Record<Locale, number>) =>
    LOCALES.filter((l) => r[l] > 0)
      .map((l) => `${l} ${number.format(r[l])}`)
      .join(" · ");

  const row = (p: ViewTotal) => (
    <li key={p.view}>
      <span className={styles.label}>{labelOf(p.view)}</span>
      <Bar value={p.total} max={maxPage} />
      <span className={styles.value}>{number.format(p.total)}</span>
      <span className={styles.detail}>
        30 dias: {number.format(p.last30)} · celular {percent(p.phone, p.total)} · {languages(p.byLang)}
      </span>
    </li>
  );

  return (
    <Shell>
      <p className={styles.note}>Páginas e painéis abertos, nos três idiomas, sem identificar ninguém. Robôs e o modo de desenvolvimento não contam.</p>

      <div className={styles.cards}>
        <div><b>{number.format(today)}</b><span>hoje</span></div>
        <div><b>{number.format(last7)}</b><span>últimos 7 dias</span></div>
        <div><b>{number.format(last30)}</b><span>últimos 30 dias</span></div>
        <div><b>{number.format(total)}</b><span>desde o início</span></div>
        <div><b>{percent(onPhone, total)}</b><span>no celular</span></div>
      </div>

      <h2>Por dia (últimos 30 dias)</h2>
      {stats.days.length === 0 ? (
        <p className={styles.note}>Ainda não há acessos registrados.</p>
      ) : (
        <ul className={styles.rows}>
          {stats.days.map((d) => (
            <li key={d.dia}>
              <span className={styles.label}>{shortDate.format(new Date(`${d.dia}T12:00:00Z`))}</span>
              <Bar value={d.total} max={maxDay} />
              <span className={styles.value}>{number.format(d.total)}</span>
              <span className={styles.detail}>celular {percent(d.no_celular, d.total)}</span>
            </li>
          ))}
        </ul>
      )}

      <h2>Por idioma</h2>
      <ul className={styles.rows}>
        {LOCALES.map((l) => (
          <li key={l}>
            <span className={styles.label}>{LANGUAGE_NAME[l]}</span>
            <Bar value={byLang[l]} max={Math.max(1, total)} />
            <span className={styles.value}>{number.format(byLang[l])}</span>
            <span className={styles.detail}>{percent(byLang[l], total)} dos acessos</span>
          </li>
        ))}
      </ul>

      <h2>Até onde a home é lida</h2>
      <p className={styles.note}>Quantas vezes cada parte chegou ao meio da tela, comparado com as aberturas da home ({number.format(homeViews)}).</p>
      <ul className={styles.rows}>
        {HOME_SECTIONS.map((s) => {
          const count = reached.get(s.id) ?? 0;
          return (
            <li key={s.id}>
              <span className={styles.label}>{s.label}</span>
              <Bar value={count} max={Math.max(1, homeViews)} />
              <span className={styles.value}>{number.format(count)}</span>
              <span className={styles.detail}>{percent(count, homeViews)} das aberturas</span>
            </li>
          );
        })}
      </ul>

      <h2>Mais acessados</h2>
      <ul className={styles.rows}>{pages.slice(0, 15).map(row)}</ul>

      <h2>Menos acessados</h2>
      <ul className={styles.rows}>{leastVisited.map(row)}</ul>
      {neverVisited.length > 0 && (
        <>
          <p className={styles.note}>Sem nenhum acesso ainda ({neverVisited.length}):</p>
          <ul className={styles.plain}>
            {neverVisited.map((v) => (
              <li key={v}>{labelOf(v)}</li>
            ))}
          </ul>
        </>
      )}

      <h2>De onde chegam (últimos 90 dias)</h2>
      {stats.origins.length === 0 ? (
        <p className={styles.note}>Nenhuma origem registrada ainda.</p>
      ) : (
        <ul className={styles.rows}>
          {stats.origins.map((o) => (
            <li key={o.origem}>
              <span className={styles.label}>{o.origem}</span>
              <Bar value={o.total} max={maxOrigin} />
              <span className={styles.value}>{number.format(o.total)}</span>
              <span className={styles.detail}>{percent(o.total, originTotal)}</span>
            </li>
          ))}
        </ul>
      )}
    </Shell>
  );
}
