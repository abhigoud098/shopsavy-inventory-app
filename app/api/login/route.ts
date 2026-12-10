import { NextResponse } from "next/server";
import { loginAdmin } from "@/backend/auth/auth.service";
import {
  setAuthCookies,
  signAccessToken,
  signRefreshToken,
} from "@/backend/auth/jwt.service";
import { validateEmail } from "@/backend/common/validators";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = String(body.identifier || body.email || body.phone || "").trim();
    const password = String(body.password || "");

    if (!identifier || !password) {
      return NextResponse.json(
        { success: false, error: "Email/phone and password are required." },
        { status: 400 }
      );
    }

    if (identifier.includes("@")) {
      const emailCheck = validateEmail(identifier);
      if (!emailCheck.valid) {
        return NextResponse.json(
          { success: false, error: emailCheck.error },
          { status: 400 }
        );
      }
    } else if (identifier.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email or phone number." },
        { status: 400 }
      );
    }

    const user = await loginAdmin({ identifier, password });
    if (!user) {
      return NextResponse.json(
        { success: false, error: "Invalid email/phone or password." },
        { status: 401 }
      );
    }

    const accessToken = await signAccessToken(user);
    const refreshToken = await signRefreshToken(user);

    const response = NextResponse.json({
      success: true,
      user,
      tokenInfo: {
        accessExpiresIn: "15m",
        refreshExpiresIn: "7d",
      },
    });

    setAuthCookies(response, accessToken, refreshToken);
    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to sign in. Please try again." },
      { status: 500 }
    );
  }
}
