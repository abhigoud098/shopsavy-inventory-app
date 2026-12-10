import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import type { NextResponse } from "next/server";

export const ACCESS_TOKEN_COOKIE = "shopsavy_access_token";
export const REFRESH_TOKEN_COOKIE = "shopsavy_refresh_token";

export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60; // 15 minutes
export const REFRESH_TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

export interface AuthTokenPayload extends JWTPayload {
  sub: string;
  email?: string | null;
  phone?: string | null;
  name?: string | null;
  role: string;
  tokenType: "access" | "refresh";
}

function getJwtSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET || "shopsavy-dev-jwt-secret-change-in-production";
  return new TextEncoder().encode(secret);
}

function getRefreshSecret(): Uint8Array {
  const secret =
    process.env.JWT_REFRESH_SECRET ||
    process.env.JWT_SECRET ||
    "shopsavy-dev-refresh-secret-change-in-production";
  return new TextEncoder().encode(secret);
}

export async function signAccessToken(user: {
  id: string;
  email?: string | null;
  phone?: string | null;
  name?: string | null;
  role: string;
}): Promise<string> {
  return new SignJWT({
    email: user.email ?? null,
    phone: user.phone ?? null,
    name: user.name ?? null,
    role: user.role,
    tokenType: "access",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(getJwtSecret());
}

export async function signRefreshToken(user: {
  id: string;
  email?: string | null;
  phone?: string | null;
  name?: string | null;
  role: string;
}): Promise<string> {
  return new SignJWT({
    email: user.email ?? null,
    phone: user.phone ?? null,
    name: user.name ?? null,
    role: user.role,
    tokenType: "refresh",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getRefreshSecret());
}

export async function verifyAccessToken(
  token: string
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (payload.tokenType !== "access" || !payload.sub) return null;
    return payload as AuthTokenPayload;
  } catch {
    return null;
  }
}

export async function verifyRefreshToken(
  token: string
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getRefreshSecret());
    if (payload.tokenType !== "refresh" || !payload.sub) return null;
    return payload as AuthTokenPayload;
  } catch {
    return null;
  }
}

export function setAuthCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken?: string
) {
  const isProd = process.env.NODE_ENV === "production";

  response.cookies.set(ACCESS_TOKEN_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    maxAge: ACCESS_TOKEN_TTL_SECONDS,
  });

  if (refreshToken) {
    response.cookies.set(REFRESH_TOKEN_COOKIE, refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      path: "/",
      maxAge: REFRESH_TOKEN_TTL_SECONDS,
    });
  }
}

export function clearAuthCookies(response: NextResponse) {
  response.cookies.set(ACCESS_TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  response.cookies.set(REFRESH_TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
