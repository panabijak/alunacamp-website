import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE } from "@/i18n/config";

/**
 * Language routing. Bahasa Melayu is the default and is served at the root
 * (internally from /ms); English lives under /en.
 *
 * - /en/...              → English, as is.
 * - /ms/...              → permanent redirect to the same path without /ms.
 * - anything else        → Bahasa Melayu, unless the visitor picked English
 *                          in the switcher (cookie), then → /en/...
 *
 * Browser language is deliberately not used: first-time visitors get BM.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/ms" || pathname.startsWith("/ms/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (request.cookies.get(LOCALE_COOKIE)?.value === "en") {
    const url = request.nextUrl.clone();
    url.pathname = `/en${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/ms${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: skip Next.js internals, the API, public assets and any file
  // with an extension (icons, sitemap.xml, robots.txt).
  matcher: ["/((?!_next/|api/|assets/|.*\\..*).*)"],
};
