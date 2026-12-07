import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PanelPage } from "@/components/panel/PanelPage";
import { resolveView } from "@/components/panel/views";
import { StatusPage } from "@/components/layout/StatusPage";
import { LOCALES, isLocale, pick, type Locale } from "@/lib/i18n";
import { allViews, segmentsOf, viewOf, type View } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/texts";

/** Every address other than the home page: panels as full pages, and the after-sending pages. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => allViews().filter((v) => v !== "home").map((view) => ({ lang, slug: segmentsOf(view, lang) })));
}

function find(lang: string, slug: string[]): { lang: Locale; view: View } | null {
  if (!isLocale(lang)) return null;
  const view = viewOf(lang, slug.map(decodeURIComponent));
  return view ? { lang, view } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[...slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = find(lang, slug);
  if (!found) return {};
  if (found.view === "sent" || found.view === "failed") {
    const title = found.view === "sent" ? pick(t.sentPageTitle, found.lang) : pick(t.errorPageTitle, found.lang);
    return { title, robots: { index: false } };
  }
  const panel = resolveView(found.view, found.lang);
  return panel ? pageMetadata(found.view, found.lang, panel.title, panel.description) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/[...slug]">) {
  const { lang, slug } = await params;
  const found = find(lang, slug);
  if (!found) notFound();
  if (found.view === "sent" || found.view === "failed") return <StatusPage lang={found.lang} sent={found.view === "sent"} />;
  return <PanelPage view={found.view} lang={found.lang} />;
}
