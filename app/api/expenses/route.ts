import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import prisma from "@/backend/prisma/prisma.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async (request: NextRequest) => {
  try {
    const storeId = request.nextUrl.searchParams.get("storeId") || undefined;
    const expenses = await prisma.expense.findMany({
      where: storeId ? { storeId } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return ok({ expenses, count: expenses.length });
  } catch (error) {
    return fail(error, 500);
  }
});

export const POST = withAuthGuard(async (request: NextRequest) => {
  try {
    const body = await request.json();
    const amount = Number(body?.amount ?? 0);
    if (!body?.category || amount <= 0) {
      return fail("Category and positive amount are required", 400);
    }
    const expense = await prisma.expense.create({
      data: {
        id: body.id || `exp_${Date.now()}`,
        category: body.category,
        amount,
        date: body.date || new Date().toISOString().split("T")[0],
        paymentMode: body.paymentMode || "Cash",
        paidTo: body.paidTo ?? null,
        description: body.description ?? null,
        storeId: body.storeId || "default_store",
      },
    });
    return ok({ expense }, 201);
  } catch (error) {
    return fail(error, 500);
  }
});
