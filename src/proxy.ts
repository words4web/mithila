import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALES = ["en", "ja", "hi"] as const;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  for (const locale of LOCALES) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      const strippedPath = pathname.slice(locale.length + 1) || "/";
      const url = request.nextUrl.clone();
      url.pathname = strippedPath;
      return NextResponse.rewrite(url);
    }
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|img|videos|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
