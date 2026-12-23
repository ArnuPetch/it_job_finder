import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authClient } from "./libs/api/better-auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { data } = await authClient.getSession();
  if (data && data.user.role === null) {
    return NextResponse.redirect(new URL("/init", request.url));
  }
  if (pathname.startsWith("/admin")) {
    if (!data) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    if (data.user.role !== "admin") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
