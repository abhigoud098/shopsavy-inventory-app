import { NextResponse } from "next/server";
import { resetAdminPassword } from "@/backend/auth/auth.service";
import {
  validateEmail,
  validatePassword,
  validatePin,
} from "@/backend/common/validators";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = String(body?.identifier || "").trim();
    const pin = String(body?.pin || "").trim();
    const newPassword = String(body?.newPassword || "");

    if (!identifier) {
      return NextResponse.json(
        { success: false, error: "Email or phone is required." },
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

    const pinCheck = validatePin(pin);
    if (!pinCheck.valid) {
      return NextResponse.json(
        { success: false, error: pinCheck.error },
        { status: 400 }
      );
    }

    const passCheck = validatePassword(newPassword);
    if (!passCheck.valid) {
      return NextResponse.json(
        { success: false, error: passCheck.error },
        { status: 400 }
      );
    }

    await resetAdminPassword({
      identifier,
      pin: pinCheck.value,
      newPassword,
    });

    return NextResponse.json({
      success: true,
      message: "Password reset successfully. Please sign in.",
    });
  } catch (error: any) {
    const msg = error?.message || "Unable to reset password.";
    const status = msg.includes("Invalid account") ? 401 : 500;
    return NextResponse.json({ success: false, error: msg }, { status });
  }
}
