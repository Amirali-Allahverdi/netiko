import { NextRequest, NextResponse } from "next/server"

const ACCESS_COOKIE = "netiko_access"
const REFRESH_COOKIE = "netiko_refresh"
const PUBLIC_PATHS = ["/login", "/register", "/api"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isAuthPage = pathname === "/login" || pathname === "/register"
  const hasAccess = Boolean(request.cookies.get(ACCESS_COOKIE)?.value)
  const hasRefresh = Boolean(request.cookies.get(REFRESH_COOKIE)?.value)
  const isAuthenticated = hasAccess || hasRefresh

  if (isAuthPage && isAuthenticated) {
    const returnTo = request.nextUrl.searchParams.get("returnTo")
    const url = request.nextUrl.clone()
    url.pathname = returnTo && returnTo.startsWith("/") ? returnTo : "/"
    url.search = ""
    return NextResponse.redirect(url)
  }

  if (
    PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))
  ) {
    return NextResponse.next()
  }

  if (!hasAccess && !hasRefresh) {
    const url = request.nextUrl.clone()
    url.pathname = "/login"
    url.searchParams.set("returnTo", pathname + request.nextUrl.search)
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
