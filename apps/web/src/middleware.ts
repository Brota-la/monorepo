import { NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  // Check if this is a protected route
  const isProtectedRoute = request.nextUrl.pathname.startsWith("/dashboard")

  if (isProtectedRoute) {
    // Check for session cookie (NextAuth v5 uses different cookie names)
    // Try both possible cookie names for NextAuth v5
    const sessionToken =
      request.cookies.get("authjs.session-token") ||
      request.cookies.get("__Secure-authjs.session-token") ||
      request.cookies.get("next-auth.session-token")

    if (!sessionToken) {
      // Redirect to login if no session token found
      const loginUrl = new URL("/login", request.url)
      loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"],
}
