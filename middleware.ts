import { NextResponse, type NextRequest } from "next/server";
import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
  setAuthCookies,
  signAccessToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "@/backend/auth/jwt.service";

const PUBLIC_PATHS = [
  "/login",
  "/signup",
  "/forgot-password",
  "/welcome",
  "/guide",
  "/swagger",
];
const PUBLIC_API_PATHS = [
  "/api/login",
  "/api/signup",
  "/api/swagger",
  "/api/auth/refresh",
  "/api/auth/logout",
  "/api/auth/me",
  "/api/auth/forgot-password",
  "/api/auth/staff-login",
];

function isPublicPath(pathname: string): boolean {
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/.well-known") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.startsWith("/icon.svg") ||
    pathname.startsWith("/apple-icon.svg") ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|webp|ico|css|js)$/)
  ) {
    return true;
  }
  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return true;
  }
  if (PUBLIC_API_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return true;
  }
  return false;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;

  const accessPayload = accessToken ? await verifyAccessToken(accessToken) : null;
  if (accessPayload) {
    return NextResponse.next();
  }

  // Access token expired or missing -> try 7-day refresh token seamlessly
  if (refreshToken) {
    const refreshPayload = await verifyRefreshToken(refreshToken);
    if (refreshPayload) {
      const newAccessToken = await signAccessToken({
        id: refreshPayload.sub,
        email: refreshPayload.email,
        phone: refreshPayload.phone,
        name: refreshPayload.name,
        role: refreshPayload.role,
      });
      const response = NextResponse.next();
      setAuthCookies(response, newAccessToken);
      return response;
    }
  }

  // Unauthenticated API calls get 401 JSON
  if (pathname.startsWith("/api/")) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  // Unauthenticated page requests redirect to /login
  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("redirect", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
