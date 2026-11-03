import { NextResponse } from "next/server";

// Optimistic gate only: sends visitors without a session cookie to the login page.
// The real authorization check (signature, expiry, role) happens in each admin page/action via getSession().
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasCookie = request.cookies.has("lk_session");
  if (!hasCookie && pathname !== "/admin/login") {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = { matcher: ["/admin/:path*"] };
