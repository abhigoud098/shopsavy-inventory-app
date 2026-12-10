import { NextResponse } from "next/server";
import { clearAuthCookies } from "@/backend/auth/jwt.service";

export const dynamic = "force-dynamic";

export async function POST() {
  const response = NextResponse.json({ success: true });
  clearAuthCookies(response);
  return response;
}
