import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const authCookie = req.cookies.get("auth_token")?.value;

  console.log("auth token", authCookie);

  const isAuth = !!authCookie;
  const url = req.nextUrl.clone();

  // If not authenticated and trying to access protected pages → redirect to /login
  if (!isAuth && url.pathname !== "/login") {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // If authenticated and tries to go to login → redirect to home
  if (isAuth && url.pathname === "/login") {
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// Only run middleware on these routes
export const config = {
  matcher: [
    "/",
    "/login",
    "/accounting",
    "/admin/:href?",
    "/analytics",
    "/applications",
    "/chat",
    "/clients",
    "/documents",
    "/employee",
    "/funnel",
    "/journal",
    "/main",
    "/notebook",
    "/objects",
    "/rating",
    "/settings",
    "/signature",
    "/tasks",
    "/users",
  ], // add your protected routes
};
