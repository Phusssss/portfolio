import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/auth")) {
    return NextResponse.next();
  }

  const host = request.headers.get("host") || "";
  const hostname = host.split(":")[0];
  
  const baseDomains = ["localhost", "myblog.vn"];
  const isSubdomain = baseDomains.some((domain) => hostname.endsWith(`.${domain}`)) && hostname !== `www.${baseDomains.find((d) => hostname.endsWith(`.${d}`))}`;
  
  if (isSubdomain) {
    const subdomain = hostname.split(".")[0];
    const url = request.nextUrl.clone();
    url.pathname = `/${subdomain}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
