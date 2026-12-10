import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
  verifyAccessToken,
  verifyRefreshToken,
} from "@/backend/auth/jwt.service";

export const dynamic = "force-dynamic";

export async function GET() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

  const accessPayload = accessToken ? await verifyAccessToken(accessToken) : null;
  const payload =
    accessPayload ||
    (refreshToken ? await verifyRefreshToken(refreshToken) : null);

  if (!payload) {
    return NextResponse.json(
      { success: false, error: "Not authenticated" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    user: {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      role: payload.role,
    },
  });
}
