import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/nunito-sans/latin-400.css";
import "@fontsource/nunito-sans/latin-600.css";
import "@fontsource/nunito-sans/latin-700.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import type { Metadata } from "next";
import { THEME_SCRIPT } from "@/components/layout/theme";
import { NotFound } from "@/components/notfound/NotFound";
import { site } from "@/lib/site";

/**
 * 404 for every address that matches no route (D-025). The site's root layout lives under [lang], so
 * Next.js serves this page directly, as one static page for the three languages. Before drawing, a short
 * script reads the language from the address ("/en/...", "/es/...", otherwise Portuguese) into <html lang>
 * and the tab title, and applies the saved theme; the CSS then shows only that language's block.
 * Without JavaScript the page shows in Portuguese.
 */
const TITLES = { pt: "Página não encontrada", en: "Page not found", es: "Página no encontrada" };
const LANG_SCRIPT = `try{var s=location.pathname.split("/")[1],t=${JSON.stringify(TITLES)};if(s==="en"||s==="es"){document.documentElement.lang=s;document.title=t[s]+" · ${site.author.name}"}}catch(e){}`;

export const metadata: Metadata = {
  title: `${TITLES.pt} · ${site.author.name}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + LANG_SCRIPT }} />
      </head>
      <body>
        <NotFound framed />
      </body>
    </html>
  );
}
