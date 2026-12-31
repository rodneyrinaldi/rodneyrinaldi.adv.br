/**
 * Share image (Open Graph, 1200 x 630) of each kind of page (D-022). Same layout everywhere: the brand on
 * top, a label for the kind of page, the title and a short text, the address and OAB at the bottom.
 * The right side changes with the kind: the author's photo (home, about), the contact (help) or the
 * page's own geometric motif (situations, readings, privacy). Representation and its services show the globe
 * of the service page, lines from Brazil to other countries (D-065), as a product shows its logo.
 *
 * Rendered by next/og (Satori), which has no CSS variables: the colors below are the dark theme of
 * src/styles/tokens.css and must follow it.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { advisoryById, readings, situationById, situations } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { productById, products } from "@/lib/products";
import { serviceById } from "@/lib/services";
import { motifSvg } from "@/lib/motif";
import type { View } from "@/lib/routes";
import { phoneDisplay, site } from "@/lib/site";
import { t } from "@/lib/texts";

export const OG_SIZE = { width: 1200, height: 630 };

const C = {
  bg: "#0a1418",
  surface: "#12252c",
  text: "#f2ede5",
  soft: "#a9b8bb",
  warm: "#d4956a",
  sand: "#e9d8c4",
  line: "rgba(233, 216, 196, 0.13)",
};

type Art = { kind: "photo" } | { kind: "motif"; seeds: string[] } | { kind: "contact" } | { kind: "product"; id: string } | { kind: "globe" };
type Card = { label: string; title: string; text: string; art: Art };

/** What the image of a view says. Same texts as the page itself. */
export function cardOf(view: View, lang: Locale): Card | null {
  const [kind, id] = view.split(":");
  const L = (tr: Parameters<typeof pick>[0]) => pick(tr, lang) as string;
  switch (kind) {
    case "home":
      return {
        label: `${L(t.roleShort)} · ${site.contact.address.city}, ${site.contact.address.state}`,
        title: L(t.heroTitleA) + L(t.heroTitleB) + L(t.heroTitleC),
        text: "",
        art: { kind: "photo" },
      };
    case "situations":
      return { label: L(t.navSituations), title: L(t.situationsTitle), text: L(t.situationsDescription), art: { kind: "motif", seeds: situations.slice(0, 3).map((s) => s.id) } };
    case "situation": {
      const s = situationById(id);
      if (!s) return null;
      const x = pick(s.text, lang);
      return { label: `${L(t.navSituations)} · ${x.group}`, title: x.title, text: x.headline, art: { kind: "motif", seeds: [s.id] } };
    }
    case "readings":
      return { label: L(t.navReadings), title: L(t.readingsTitle), text: L(t.readingsDescription), art: { kind: "motif", seeds: readings.slice(0, 3).map((r) => r.id) } };
    case "reading": {
      const r = readings.find((x) => x.id === id);
      if (!r) return null;
      const x = pick(r.text, lang);
      const group = situationById(r.situation);
      const label = group ? `${L(t.navReadings)} · ${pick(group.text, lang).group}` : L(t.navReadings);
      return { label, title: x.title, text: x.summary, art: { kind: "motif", seeds: [r.id] } };
    }
    case "simulator": {
      const family = situationById("familia");
      const label = family ? `${L(t.navSituations)} · ${pick(family.text, lang).group}` : L(t.simShort);
      return { label, title: L(t.simTitle), text: L(t.simDescription), art: { kind: "motif", seeds: ["simulator", "familia"] } };
    }
    case "advisory": {
      if (!id) return { label: L(t.advEyebrow), title: L(t.advTitle), text: L(t.advDescription), art: { kind: "motif", seeds: ["assessoria", "assessoria-lojistas", "assessoria-saude"] } };
      const p = advisoryById(id);
      if (!p) return null;
      const x = pick(p.text, lang);
      return { label: `${L(t.navAdvisory)} · ${x.title}`, title: x.headline, text: x.short, art: { kind: "motif", seeds: [`assessoria-${p.id}`] } };
    }
    case "b2b":
      return { label: `${L(t.navB2b)} · ${L(t.b2bEyebrow)}`, title: L(t.b2bLead).split(".")[0], text: products.map((p) => pick(p.text, lang).name).join(" · "), art: { kind: "motif", seeds: products.slice(0, 3).map((p) => `b2b-${p.id}`) } };
    case "soon":
      return { label: L(t.soonEyebrow), title: L(t.soonTitle), text: L(t.soonDescription), art: { kind: "motif", seeds: products.slice(1, 4).map((p) => `b2b-${p.id}`) } };
    case "product": {
      const p = productById(id);
      const x = p?.landing && pick(p.landing.text, lang);
      if (!p || !x) return null;
      return { label: `${L(t.navB2b)} · ${x.label}`, title: x.title, text: "", art: p.brand ? { kind: "product", id: p.id } : { kind: "motif", seeds: [`b2b-${p.id}`] } };
    }
    case "representation":
      return { label: L(t.navRepresentation), title: L(t.repTitle), text: L(t.repDescription), art: { kind: "globe" } };
    case "service": {
      const sv = serviceById(id);
      if (!sv) return null;
      const x = pick(sv.text, lang);
      return { label: x.label, title: x.title, text: x.description, art: { kind: "globe" } };
    }
    case "about":
      return { label: L(t.navAbout), title: site.author.name, text: L(t.aboutDescription), art: { kind: "photo" } };
    case "help":
      return { label: L(t.navHelpShort), title: L(t.navHelp), text: L(t.helpDescription), art: { kind: "contact" } };
    case "privacy":
      return { label: site.name, title: L(t.privacy), text: L(t.privacyDescription), art: { kind: "motif", seeds: ["privacy"] } };
    default:
      return null;
  }
}

/** Cuts a text at a word, so it fits the lines it has. */
function fit(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.:;]$/, "")}…`;
}

/* The globe on the service page's stage (ServiceLanding), in the dark theme: --globe-ring and --terracotta. */
const GLOBE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" fill="none">
<g stroke="rgba(242,237,229,0.34)" stroke-width="1.6"><circle cx="160" cy="160" r="140"/><ellipse cx="160" cy="160" rx="140" ry="54"/><ellipse cx="160" cy="160" rx="62" ry="140"/></g>
<g stroke="#d4956a" stroke-width="2.4" stroke-dasharray="6 8"><path d="M196 222 C 150 120, 110 90, 70 84"/><path d="M196 222 C 230 140, 250 110, 262 96"/><path d="M196 222 C 170 170, 120 160, 88 176"/></g>
<g fill="#f2ede5"><circle cx="70" cy="84" r="7"/><circle cx="262" cy="96" r="7"/><circle cx="88" cy="176" r="7"/></g>
<circle cx="196" cy="222" r="11" fill="#d4956a"/></svg>`;

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

export async function ogAssets() {
  // Literal paths, so the build traces only these files.
  const cwd = process.cwd();
  const [manrope600, manrope700, nunito400, mark, photo, stjStacked] = await Promise.all([
    readFile(join(cwd, "node_modules/@fontsource/manrope/files/manrope-latin-600-normal.woff")),
    readFile(join(cwd, "node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff")),
    readFile(join(cwd, "node_modules/@fontsource/nunito-sans/files/nunito-sans-latin-400-normal.woff")),
    readFile(join(cwd, "public/brand/mark.png")),
    readFile(join(cwd, "public/brand/perfil.jpg")),
    readFile(join(cwd, "public/brand/stj-mcp/stacked.png")),
  ]);
  return {
    fonts: [
      { name: "Manrope", data: manrope600, weight: 600 as const, style: "normal" as const },
      { name: "Manrope", data: manrope700, weight: 700 as const, style: "normal" as const },
      { name: "Nunito Sans", data: nunito400, weight: 400 as const, style: "normal" as const },
    ],
    mark: `data:image/png;base64,${mark.toString("base64")}`,
    photo: `data:image/jpeg;base64,${photo.toString("base64")}`,
    /** Product logos for their pages (D-047), by product id. */
    products: { "stj-mcp": `data:image/png;base64,${stjStacked.toString("base64")}` } as Record<string, string>,
  };
}

type Assets = Awaited<ReturnType<typeof ogAssets>>;

export function CardImage({ card, lang, assets }: { card: Card; lang: Locale; assets: Assets }) {
  const title = fit(card.title, 90);
  const titleSize = title.length > 64 ? 50 : title.length > 26 ? 58 : 68;
  const seed = card.art.kind === "motif" ? card.art.seeds[0] : card.title;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.bg, color: C.text, fontFamily: "Nunito Sans", position: "relative" }}>
      {/* Large, faint motif behind everything: the same language as the cards on the site. */}
      <img src={svgUri(motifSvg(`og-${seed}`, 2))} width={760} height={760} style={{ position: "absolute", left: 500, top: -150 }} alt="" />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: C.warm }} />

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 56px 80px", width: card.art.kind === "contact" ? 680 : 760 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img src={assets.mark} width={60} height={60} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 30, lineHeight: 1.1 }}>rodney rinaldi</span>
            <span style={{ fontSize: 15, letterSpacing: 5, color: C.soft, textTransform: "uppercase" }}>{pick(t.roleShort, lang)}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 21, letterSpacing: 3, color: C.warm, textTransform: "uppercase", marginBottom: 18 }}>
            {card.label}
          </span>
          <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: titleSize, lineHeight: 1.1, letterSpacing: -1 }}>{title}</span>
          {card.text && <span style={{ fontSize: 26, lineHeight: 1.4, color: C.soft, marginTop: 22 }}>{fit(card.text, 105)}</span>}
        </div>

        <div style={{ display: "flex", fontSize: 19, color: C.soft, gap: 14 }}>
          <span>{site.url.replace("https://", "")}</span>
          <span style={{ color: C.warm }}>·</span>
          <span>{site.author.registration}</span>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", paddingRight: 64 }}>{art(card.art, lang, assets)}</div>
    </div>
  );
}

function art(a: Art, lang: Locale, assets: Assets) {
  if (a.kind === "photo") {
    return <img src={assets.photo} width={320} height={320} style={{ borderRadius: 999, border: `6px solid ${C.surface}` }} alt="" />;
  }
  if (a.kind === "product") {
    // The product's stacked logo on the deep petrol of its page (D-047, D-049): --stj-bg and --stj-line.
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 380, height: 380, borderRadius: 28, background: "#081c21", border: "1px solid rgba(212, 149, 106, 0.3)" }}>
        <img src={assets.products[a.id]} width={320} height={199} alt="" />
      </div>
    );
  }
  if (a.kind === "globe") {
    // The same petrol box as a product's logo (--stj-bg, --stj-line), so every landing page reads alike.
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 380, height: 380, borderRadius: 28, background: "#081c21", border: "1px solid rgba(212, 149, 106, 0.3)" }}>
        <img src={svgUri(GLOBE_SVG)} width={300} height={300} alt="" />
      </div>
    );
  }
  if (a.kind === "contact") {
    const rows: [string, string][] = [
      ["WhatsApp", phoneDisplay(lang)],
      [pick(t.mailLabel, lang), site.contact.email],
      [site.contact.address.district, `${site.contact.address.city}, ${site.contact.address.state}`],
    ];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 22, padding: "34px 36px", borderRadius: 24, background: C.surface, border: `1px solid ${C.line}`, width: 420 }}>
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 16, letterSpacing: 3, color: C.warm, textTransform: "uppercase" }}>{k}</span>
            <span style={{ fontSize: 24, color: C.sand, marginTop: 4 }}>{v}</span>
          </div>
        ))}
      </div>
    );
  }
  // One motif, or several overlapping for a list page; much stronger than on the cards, it is seen small.
  return (
    <div style={{ display: "flex", position: "relative", width: 380, height: 380 }}>
      {a.seeds.map((s, i) => (
        <img key={s} src={svgUri(motifSvg(s, 9))} width={380 - i * 50} height={380 - i * 50} style={{ position: "absolute", left: i * 40, top: i * 34 }} alt="" />
      ))}
    </div>
  );
}
