import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import { listSuppliers } from "@/backend/suppliers/suppliers.service";
import { validateEmail, validateGstin, validatePhone } from "@/backend/common/validators";
import prisma from "@/backend/prisma/prisma.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async () => {
  try {
    const suppliers = await listSuppliers();
    return ok({ suppliers, count: suppliers.length });
  } catch (error) {
    return fail(error, 500);
  }
});

export const POST = withAuthGuard(async (request: NextRequest) => {
  try {
    const body = await request.json();
    if (!body?.name || !body?.phone) {
      return fail("Supplier name and phone are required", 400);
    }
    const phoneCheck = validatePhone(body.phone, body.countryCode || "+91");
    if (!phoneCheck.valid) return fail(phoneCheck.error || "Invalid phone", 400);

    let cleanEmail: string | null = null;
    if (body.email) {
      const emailCheck = validateEmail(body.email);
      if (!emailCheck.valid) return fail(emailCheck.error || "Invalid email", 400);
      cleanEmail = emailCheck.value;
    }

    const gstinCheck = validateGstin(body.gstin);
    if (!gstinCheck.valid) return fail(gstinCheck.error || "Invalid GSTIN", 400);

    const supplier = await prisma.supplier.create({
      data: {
        id: body.id || `sup_${Date.now()}`,
        name: String(body.name).trim(),
        contactPerson: body.contactPerson ?? null,
        phone: phoneCheck.e164,
        email: cleanEmail,
        gstin: gstinCheck.value,
        address: body.address ?? null,
        paymentTerms: body.paymentTerms ?? "Net 15",
        outstandingBalance: Number(body.outstandingBalance ?? 0),
        categoriesSupplied: Array.isArray(body.categoriesSupplied)
          ? body.categoriesSupplied
          : [],
      },
    });
    return ok({ supplier }, 201);
  } catch (error) {
    return fail(error, 500);
  }
});
