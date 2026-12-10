import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import { listCustomers } from "@/backend/customers/customers.service";
import { validateEmail, validatePhone } from "@/backend/common/validators";
import prisma from "@/backend/prisma/prisma.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async () => {
  try {
    const customers = await listCustomers();
    return ok({ customers, count: customers.length });
  } catch (error) {
    return fail(error, 500);
  }
});

export const POST = withAuthGuard(async (request: NextRequest) => {
  try {
    const body = await request.json();
    if (!body?.name || !body?.phone) {
      return fail("Customer name and phone are required", 400);
    }
    const phoneCheck = validatePhone(body.phone, body.countryCode || "+91");
    if (!phoneCheck.valid) return fail(phoneCheck.error || "Invalid phone", 400);

    let cleanEmail: string | null = null;
    if (body.email) {
      const emailCheck = validateEmail(body.email);
      if (!emailCheck.valid) return fail(emailCheck.error || "Invalid email", 400);
      cleanEmail = emailCheck.value;
    }

    const customer = await prisma.customer.create({
      data: {
        id: body.id || `cust_${Date.now()}`,
        name: String(body.name).trim(),
        phone: phoneCheck.e164,
        email: cleanEmail,
        address: body.address ?? null,
        outstandingBalance: Number(body.outstandingBalance ?? 0),
        creditLimit: Number(body.creditLimit ?? 5000),
        notes: body.notes ?? null,
      },
    });
    return ok({ customer }, 201);
  } catch (error) {
    return fail(error, 500);
  }
});
