import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isComingSoonEnabled(): boolean {
  // Default to enabled when COMING_SOON is unset (e.g., on Vercel before env vars are added);
  // explicitly set COMING_SOON=false to serve the normal site.
  return process.env.COMING_SOON?.trim().toLowerCase() !== "false";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isComingSoonEnabled()) {
    if (pathname === "/coming-soon") {
      const response = NextResponse.next();
      response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      return response;
    }
    return NextResponse.next();
  }

  if (pathname === "/robots.txt") {
    return new NextResponse("User-agent: *\nDisallow: /\n", {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow, noarchive",
      },
    });
  }

  if (pathname === "/coming-soon") {
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = "/coming-soon";
  redirectUrl.search = "";

  const response = NextResponse.redirect(redirectUrl, 307);
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|icon\\.svg|favicon\\.ico).*)",
  ],
};
