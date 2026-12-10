import { NextResponse } from "next/server";
import prisma from "@/backend/prisma/prisma.service";
import { validatePin } from "@/backend/common/validators";
import {
  setAuthCookies,
  signAccessToken,
  signRefreshToken,
} from "@/backend/auth/jwt.service";
import { ROLE_DEFAULT_HOME } from "@/backend/roles/roles.constants";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const phoneInput = String(body?.phone || "").trim();
    const pin = String(body?.pin || "").trim();

    if (!phoneInput || !pin) {
      return NextResponse.json(
        { success: false, error: "Phone number and PIN are required." },
        { status: 400 }
      );
    }

    const pinCheck = validatePin(pin);
    if (!pinCheck.valid) {
      return NextResponse.json(
        { success: false, error: pinCheck.error },
        { status: 400 }
      );
    }

    const digits = phoneInput.replace(/\D/g, "");
    const phoneCandidates = digits
      ? [phoneInput, digits, `+${digits}`, `+91${digits}`]
      : [phoneInput];

    const staff = await prisma.staff.findFirst({
      where: {
        OR: phoneCandidates.map((p) => ({ phone: p })),
      },
    });

    if (!staff || !staff.active || staff.pin !== pinCheck.value) {
      return NextResponse.json(
        { success: false, error: "Invalid phone number or staff PIN." },
        { status: 401 }
      );
    }

    const userPayload = {
      id: staff.id,
      name: staff.name,
      email: staff.email,
      phone: staff.phone,
      role: staff.role,
    };

    const accessToken = await signAccessToken(userPayload);
    const refreshToken = await signRefreshToken(userPayload);

    const response = NextResponse.json({
      success: true,
      user: userPayload,
      redirectTo: ROLE_DEFAULT_HOME[staff.role] || "/",
    });

    setAuthCookies(response, accessToken, refreshToken);
    return response;
  } catch (error) {
    console.error("Staff PIN login error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to sign in with PIN." },
      { status: 500 }
    );
  }
}
