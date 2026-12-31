/**
 * Every public address of the site, in the three languages (docs/requisitos.md, "Páginas e painéis").
 * Single source: links, panels, the catch-all page, sitemap, hreflang and the language menu all use it.
 *
 * A "view" is a page independent of language ("about", "situation:familia"); pathOf() gives its address
 * in one language and resolvePath() goes back from an address to the view.
 */
import { advisoryProfiles, readings, situations } from "./content";
import { SOON_SLUG, isLive, landingProducts, productById } from "./products";
import { isLiveService, serviceById, services } from "./services";
import { DEFAULT_LOCALE, LOCALES, isLocale, pick, prefix, type Locale, type Tr } from "./i18n";

const SECTIONS = {
  situations: ["situacoes", "situations", "situaciones"],
  readings: ["leituras", "readings", "lecturas"],
  simulator: ["simulador-de-partilha", "division-simulator", "simulador-de-particion"],
  advisory: ["assessoria", "advisory", "asesoria"],
  b2b: ["b2b", "b2b", "b2b"],
  /** The services for clients: a panel with a card per service, each opening its own page below it (D-065). */
  representation: ["representacao", "representation", "representacion"],
  about: ["quem-sou", "about", "quien-soy"],
  help: ["como-posso-ajudar", "how-can-i-help", "como-puedo-ayudar"],
  privacy: ["privacidade", "privacy", "privacidad"],
  sent: ["mensagem-enviada", "message-sent", "mensaje-enviado"],
  failed: ["mensagem-nao-enviada", "message-not-sent", "mensaje-no-enviado"],
} as const satisfies Record<string, Tr>;

type Section = keyof typeof SECTIONS;
/**
 * "soon" and "product:<id>" live under /b2b and are full pages, never panels (D-044, D-045); "service:<id>"
 * lives under /representacao and is a full page too (D-064, D-065).
 */
export type View =
  | "home"
  | Section
  | "soon"
  | `situation:${string}`
  | `reading:${string}`
  | `advisory:${string}`
  | `product:${string}`
  | `service:${string}`;

/** Views that open as panels over the page (D-007). "sent" and "failed" are plain pages (no JavaScript). */
export const PANEL_SECTIONS: Section[] = ["situations", "advisory", "representation", "b2b", "readings", "simulator", "about", "help", "privacy"];

/** Every view, in sitemap order. */
export function allViews(): View[] {
  return [
    "home",
    "situations",
    ...situations.map((s) => `situation:${s.id}` as View),
    "simulator",
    "advisory",
    ...advisoryProfiles.map((p) => `advisory:${p.id}` as View),
    "representation",
    ...services.map((s) => `service:${s.id}` as View),
    "b2b",
    ...landingProducts().map((p) => `product:${p.id}` as View),
    "soon",
    "readings",
    ...readings.map((r) => `reading:${r.id}` as View),
    "about",
    "help",
    "privacy",
    "sent",
    "failed",
  ];
}

/** Path segments of a view after the language prefix ([] for home). */
export function segmentsOf(view: View, lang: Locale): string[] {
  if (view === "home") return [];
  const [kind, id] = view.split(":");
  if (kind === "situation") {
    const s = situations.find((x) => x.id === id);
    return s ? [pick(SECTIONS.situations, lang), pick(s.slug, lang)] : [];
  }
  if (kind === "reading") {
    const r = readings.find((x) => x.id === id);
    return r ? [pick(SECTIONS.readings, lang), pick(r.slug, lang)] : [];
  }
  if (kind === "soon") return [pick(SECTIONS.b2b, lang), pick(SOON_SLUG, lang)];
  if (kind === "product") {
    const p = productById(id);
    return p?.landing ? [pick(SECTIONS.b2b, lang), p.slug] : [];
  }
  if (kind === "service") {
    const s = serviceById(id);
    return s ? [pick(SECTIONS.representation, lang), pick(s.slug, lang)] : [];
  }
  if (kind === "advisory" && id) {
    const p = advisoryProfiles.find((x) => x.id === id);
    return p ? [pick(SECTIONS.advisory, lang), pick(p.slug, lang)] : [];
  }
  return [pick(SECTIONS[kind as Section], lang)];
}

/** Address of a view in a language: "/quem-sou", "/en/about", "/es". */
export function pathOf(view: View, lang: Locale): string {
  const path = [prefix(lang), ...segmentsOf(view, lang)].join("/");
  return path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
}

/** View for the segments after the language prefix, or null if the address does not exist. */
export function viewOf(lang: Locale, segments: string[]): View | null {
  if (segments.length === 0) return "home";
  const [first, second, ...rest] = segments;
  if (rest.length > 0) return null;
  const section = (Object.keys(SECTIONS) as Section[]).find((k) => pick(SECTIONS[k], lang) === first);
  if (!section) return null;
  if (second === undefined) return section;
  if (section === "representation") {
    const s = services.find((x) => pick(x.slug, lang) === second);
    return s ? `service:${s.id}` : null;
  }
  if (section === "situations") {
    const s = situations.find((x) => pick(x.slug, lang) === second);
    return s ? `situation:${s.id}` : null;
  }
  if (section === "readings") {
    const r = readings.find((x) => pick(x.slug, lang) === second);
    return r ? `reading:${r.id}` : null;
  }
  if (section === "advisory") {
    const p = advisoryProfiles.find((x) => pick(x.slug, lang) === second);
    return p ? `advisory:${p.id}` : null;
  }
  if (section === "b2b") {
    if (second === pick(SOON_SLUG, lang)) return "soon";
    const p = landingProducts().find((x) => x.slug === second);
    return p ? `product:${p.id}` : null;
  }
  return null;
}

/** Language and view of a browser address ("/en/about" → en, about). */
export function resolvePath(pathname: string): { lang: Locale; view: View } | null {
  const parts = pathname.split("/").filter(Boolean).map(decodeURIComponent);
  let lang: Locale = DEFAULT_LOCALE;
  if (parts[0] && isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) lang = parts.shift() as Locale;
  const view = viewOf(lang, parts);
  return view ? { lang, view } : null;
}

export function isPanelView(view: View): boolean {
  const kind = view.split(":")[0];
  return kind === "situation" || kind === "reading" || (PANEL_SECTIONS as string[]).includes(kind);
}

export function isPanelPath(pathname: string): boolean {
  const found = resolvePath(pathname);
  return !!found && isPanelView(found.view);
}

/** Whether a view is in the sitemap and open to search engines: not the after-sending pages, not drafts. */
export function isIndexed(view: View): boolean {
  if (view === "sent" || view === "failed") return false;
  const [kind, id] = view.split(":");
  if (kind === "product") {
    const p = productById(id);
    return !!p && isLive(p);
  }
  if (kind === "service") {
    const s = serviceById(id);
    return !!s && isLiveService(s);
  }
  return true;
}

/** Full pages of their own, never a panel frame: B2B products, "coming soon" and services. */
export function isFullPageView(view: View): boolean {
  return view === "soon" || view.startsWith("product:") || view.startsWith("service:");
}

/**
 * Language search engines offer to visitors whose language is none of the three (x-default): Portuguese,
 * except on service pages for people abroad, where it is English (D-064).
 */
export function defaultLocaleOf(view: View): Locale {
  return view.startsWith("service:") ? "en" : DEFAULT_LOCALE;
}

/** The page a questionnaire may open on (D-055): a B2B product with a page, or a service (D-064). */
export function formPageView(id: string): View | null {
  if (productById(id)?.landing) return `product:${id}`;
  if (serviceById(id)) return `service:${id}`;
  return null;
}

/** The same view in every language (hreflang and the language menu). */
export function alternatesOf(view: View): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, pathOf(view, l)])) as Record<Locale, string>;
}

/**
 * Share image (Open Graph) of a view: "/og/pt/home.png", "/og/en/situation-familia.png".
 * The after-sending pages are not indexed and have none.
 */
export function ogImageOf(view: View, lang: Locale): string {
  return `/og/${lang}/${view.replace(":", "-")}.png`;
}

/** Views that have a share image. */
export function ogViews(): View[] {
  return allViews().filter((v) => v !== "sent" && v !== "failed");
}

/** View of a share image file name ("situation-familia.png"), or null. */
export function viewOfOgName(name: string): View | null {
  const base = name.replace(/\.png$/, "");
  return ogViews().find((v) => v.replace(":", "-") === base) ?? null;
}

/** Usage numbers for the author (D-024): Portuguese only, not linked, not in the sitemap, not indexed. */
/** Server addresses the browser calls: the contact form (D-015) and the questionnaires (D-055). */
export const API = {
  contact: "/api/contato",
  form: (slug: string) => `/api/formularios/${encodeURIComponent(slug)}`,
} as const;

/** The link parameter that opens a questionnaire on a B2B product or service page: /b2b/stj-mcp?form=<slug> (D-055, D-064). */
export const FORM_PARAM = "form";

export const STATUS_PATH = "/status";

/**
 * Parts of the home page counted when they come into view (D-024), in reading order. The id is the
 * section's `data-count-section`; it is recorded after the home address of the language ("/en#situacoes").
 */
export const HOME_SECTIONS = [
  { id: "topo", label: "Abertura" },
  { id: "situacoes", label: "O que está acontecendo com você?" },
  { id: "assessoria", label: "Assessoria para quem trabalha" },
  { id: "trabalho", label: "Como eu trabalho" },
  { id: "apoio", label: "Uma pessoa responde por tudo" },
  { id: "eu", label: "Sou Rodney Rinaldi" },
  { id: "leituras", label: "Leituras" },
  { id: "ajuda", label: "Como posso ajudar?" },
] as const;

/** Whether a visit is to a real address of the site (pages) or a real part of a home page (sections). */
export function isCountable(path: string, kind: "pagina" | "secao"): boolean {
  if (kind === "secao") {
    const [page, id] = path.split("#");
    return LOCALES.some((l) => pathOf("home", l) === page) && HOME_SECTIONS.some((s) => s.id === id);
  }
  return LOCALES.some((l) => allViews().some((v) => pathOf(v, l) === path));
}
