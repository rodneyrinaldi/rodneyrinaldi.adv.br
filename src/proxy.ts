/**
 * Languages in the address (D-010): Portuguese has no prefix, English /en, Spanish /es.
 * Internally every page lives under app/[lang], so "/quem-sou" is served from "/pt/quem-sou"
 * (rewrite, the address stays the same) and "/pt/..." is redirected to the address without prefix.
 */
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/en" || pathname.startsWith("/en/") || pathname === "/es" || pathname.startsWith("/es/")) {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = `/pt${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not for files: Next.js internals, the API, public/brand, the share images and the metadata files
  // (path-to-regexp cannot express "has an extension", so they are listed).
  matcher: ["/((?!_next/|api/|brand/|og/|icon\\.png|apple-icon|favicon\\.ico|sitemap\\.xml|robots\\.txt).*)"],
};
