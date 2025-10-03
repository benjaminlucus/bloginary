// middleware.js
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function middleware(req) {
  const token =
    req.cookies.get("accessToken")?.value ||
    req.headers.get("authorization")?.replace("Bearer ", "");

    console.log('token of dashboard', token)

  const url = req.nextUrl.clone();

  // No token → redirect if accessing protected route
  if (!token && url.pathname.startsWith("/dashboard")) {
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  try {
    if (token) {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      // You can’t attach user to req here (like in Express)
      // Instead, forward decoded user data in headers
      const requestHeaders = new Headers(req.headers);
      requestHeaders.set("userFull", decoded);

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    }
  } catch (err) {
    console.error("JWT Error:", err.message);

    // If token invalid → force login
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"], // protect dashboard routes
};

