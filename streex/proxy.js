import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  COMPANY_COOKIE,
  verifyCompanyToken,
  verifySessionToken,
} from "./lib/auth";

// Protège les zones privées : /admin (administrateur) et /espace-client (entreprise).
export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Espace client entreprise : exige une session entreprise valide.
  if (pathname === "/espace-client" || pathname.startsWith("/espace-client/")) {
    const companyToken = request.cookies.get(COMPANY_COOKIE)?.value;
    if (!verifyCompanyToken(companyToken)) {
      return NextResponse.redirect(new URL("/connexion", request.url));
    }
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_COOKIE)?.value;
  const authenticated = verifySessionToken(token);

  if (pathname === "/admin/login") {
    if (authenticated) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!authenticated) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/espace-client/:path*"],
};
