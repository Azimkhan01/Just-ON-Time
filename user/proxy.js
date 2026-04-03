import { NextResponse } from "next/server"

export default function proxy(req) {
  const pathname = req.nextUrl.pathname
  // console.log(pathname);
  
  const token = req.cookies.get("token")

  console.log("🛡️ Proxy running:", pathname)

  if (pathname.startsWith("/user") && !token) {
    return NextResponse.redirect(new URL("/user/login", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/user/home/:path*","/user/profile"],
}
