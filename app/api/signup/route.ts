import { NextResponse } from "next/server";
import { registerAdminWithShop } from "@/backend/auth/auth.service";
import {
  validateEmail,
  validateGstin,
  validatePassword,
  validatePhone,
  validatePin,
} from "@/backend/common/validators";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      countryCode = "+91",
      phone,
      pin,
      password,
      shopName,
      tagline,
      gstin,
      address,
      currency,
      currencyCode,
      invoicePrefix,
      storeName,
    } = body || {};

    if (!name || String(name).trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Owner name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!shopName || String(shopName).trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Shop / Business name must be at least 2 characters." },
        { status: 400 }
      );
    }

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      return NextResponse.json(
        { success: false, error: emailCheck.error },
        { status: 400 }
      );
    }

    const phoneCheck = validatePhone(phone, countryCode);
    if (!phoneCheck.valid) {
      return NextResponse.json(
        { success: false, error: phoneCheck.error },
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

    const passCheck = validatePassword(password);
    if (!passCheck.valid) {
      return NextResponse.json(
        { success: false, error: passCheck.error },
        { status: 400 }
      );
    }

    const gstinCheck = validateGstin(gstin);
    if (!gstinCheck.valid) {
      return NextResponse.json(
        { success: false, error: gstinCheck.error },
        { status: 400 }
      );
    }

    const result = await registerAdminWithShop({
      name: String(name).trim(),
      email: emailCheck.value,
      phone: phoneCheck.e164,
      pin: pinCheck.value,
      password,
      shopName: String(shopName).trim(),
      tagline,
      gstin: gstinCheck.value ?? undefined,
      address,
      currency,
      currencyCode,
      invoicePrefix,
      storeName,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registration complete. Please sign in to continue.",
        user: result.user,
        store: result.store,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    const status = error?.message?.includes("already exists") ? 409 : 500;
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Failed to register admin account.",
      },
      { status }
    );
  }
}
