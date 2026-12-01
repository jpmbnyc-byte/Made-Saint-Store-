import { NextResponse, type NextRequest } from "next/server";
import { isInternalPath, passwordFrom, safeEqual } from "@/lib/internal-access";

/** Basic auth on internal tools. See src/lib/internal-access.ts. */
export function middleware(req: NextRequest) {
  if (!isInternalPath(req.nextUrl.pathname)) return NextResponse.next();

  const expected = process.env.ADMIN_TOKEN;
  if (!expected) {
    if (process.env.NODE_ENV !== "production") return NextResponse.next();
    return new NextResponse("Not found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow" } });
  }

  const given = passwordFrom(req.headers.get("authorization"));
  if (given !== null && safeEqual(given, expected)) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="MADE SAiNT house", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "no-store",
    },
  });
}

export const config = {
  matcher: ["/launch/:path*", "/studio/:path*", "/package/:path*", "/wardrobe/study/:path*", "/admin/:path*", "/ms-tm01/:path*"],
};
