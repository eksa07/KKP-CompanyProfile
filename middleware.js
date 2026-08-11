import { NextResponse } from "next/server";

export function middleware(request) {
  const url = request.nextUrl.clone();
  const sessionCookie = request.cookies.get("user_session");

  // 1. Jika akses folder /admin (selain halaman login) TAPI belum login
  if (url.pathname.startsWith("/admin") && !url.pathname.startsWith("/admin/login")) {
    if (!sessionCookie) {
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  // 2. Jika sudah login TAPI iseng buka halaman login
  if (url.pathname === "/admin/login" && sessionCookie) {
    url.pathname = "/admin/portfolio"; // <-- KITA UBAH KE PORTFOLIO
    return NextResponse.redirect(url);
  }

  // 3. Jika mengakses root "/admin" saja, arahkan ke portofolio
  if (url.pathname === "/admin") {
    url.pathname = "/admin/portfolio";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};