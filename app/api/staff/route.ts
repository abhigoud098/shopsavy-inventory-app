import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import { validatePhone, validatePin, validateEmail } from "@/backend/common/validators";
import prisma from "@/backend/prisma/prisma.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(
  async () => {
    const staff = await prisma.staff.findMany({
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        name: true,
        phone: true,
        role: true,
        email: true,
        avatar: true,
        active: true,
        createdAt: true,
      },
    });
    return ok({ staff });
  },
  { roles: ["OWNER", "MANAGER"] }
);

export const POST = withAuthGuard(
  async (request: NextRequest) => {
    try {
      const body = await request.json();
      if (!body?.name || !body?.phone || !body?.pin || !body?.role) {
        return fail("Name, phone, role, and PIN are required", 400);
      }

      const phoneCheck = validatePhone(body.phone, body.countryCode || "+91");
      if (!phoneCheck.valid) return fail(phoneCheck.error || "Invalid phone", 400);

      const pinCheck = validatePin(body.pin);
      if (!pinCheck.valid) return fail(pinCheck.error || "Invalid PIN", 400);

      let cleanEmail: string | null = null;
      if (body.email) {
        const emailCheck = validateEmail(body.email);
        if (!emailCheck.valid) return fail(emailCheck.error || "Invalid email", 400);
        cleanEmail = emailCheck.value;
      }

      const staff = await prisma.staff.create({
        data: {
          id: body.id || `staff_${Date.now()}`,
          name: String(body.name).trim(),
          phone: phoneCheck.e164,
          email: cleanEmail,
          role: String(body.role).toUpperCase(),
          pin: pinCheck.value,
          avatar: body.avatar || "👤",
          active: true,
        },
      });

      const { pin: _, ...safeStaff } = staff;
      return ok({ staff: safeStaff }, 201);
    } catch (error) {
      return fail(error, 500);
    }
  },
  { roles: ["OWNER", "MANAGER"] }
);

export const PATCH = withAuthGuard(
  async (request: NextRequest) => {
    try {
      const body = await request.json();
      if (!body?.id) return fail("Staff ID is required", 400);

      const updated = await prisma.staff.update({
        where: { id: body.id },
        data: {
          ...(body.active !== undefined ? { active: Boolean(body.active) } : {}),
          ...(body.role ? { role: String(body.role).toUpperCase() } : {}),
          ...(body.pin ? { pin: String(body.pin).trim() } : {}),
        },
      });
      const { pin: _, ...safeStaff } = updated;
      return ok({ staff: safeStaff });
    } catch (error) {
      return fail(error, 500);
    }
  },
  { roles: ["OWNER", "MANAGER"] }
);
