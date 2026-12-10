import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  REFRESH_TOKEN_COOKIE,
  setAuthCookies,
  signAccessToken,
  verifyRefreshToken,
} from "@/backend/auth/jwt.service";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { success: false, error: "Refresh token missing" },
        { status: 401 }
      );
    }

    const payload = await verifyRefreshToken(refreshToken);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired refresh token" },
        { status: 401 }
      );
    }

    const newAccessToken = await signAccessToken({
      id: payload.sub,
      email: payload.email,
      phone: payload.phone,
      name: payload.name,
      role: payload.role,
    });

    const response = NextResponse.json({
      success: true,
      accessExpiresIn: "15m",
    });
    setAuthCookies(response, newAccessToken);
    return response;
  } catch (error) {
    console.error("Refresh token error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to refresh token" },
      { status: 500 }
    );
  }
}
