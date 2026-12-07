/** Share images (D-022): one PNG per page and language, made at build time. */
import { ImageResponse } from "next/og";
import { LOCALES, isLocale } from "@/lib/i18n";
import { ogImageOf, ogViews, viewOfOgName } from "@/lib/routes";
import { CardImage, OG_SIZE, cardOf, ogAssets } from "./card";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => ogViews().map((view) => ({ lang, name: ogImageOf(view, lang).split("/").pop()! })));
}

export async function GET(_request: Request, ctx: RouteContext<"/og/[lang]/[name]">) {
  const { lang, name } = await ctx.params;
  const view = viewOfOgName(name);
  const card = isLocale(lang) && view ? cardOf(view, lang) : null;
  if (!card || !isLocale(lang)) return new Response("Not found", { status: 404 });
  const assets = await ogAssets();
  return new ImageResponse(<CardImage card={card} lang={lang} assets={assets} />, { ...OG_SIZE, fonts: assets.fonts });
}
