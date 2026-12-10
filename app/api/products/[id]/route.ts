import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import prisma from "@/backend/prisma/prisma.service";
import {
  updateProduct,
  deleteProduct,
} from "@/backend/products/products.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard<{ id: string }>(async (_request, context) => {
  try {
    const { id } = await context.params!;
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true, supplier: true, batches: true },
    });
    if (!product) return fail("Product not found", 404);
    return ok({ product });
  } catch (error) {
    return fail(error, 500);
  }
});

export const PATCH = withAuthGuard<{ id: string }>(async (request: NextRequest, context) => {
  try {
    const { id } = await context.params!;
    const body = await request.json();
    const product = await updateProduct(id, body);
    return ok({ product });
  } catch (error) {
    return fail(error, 500);
  }
});

export const DELETE = withAuthGuard<{ id: string }>(async (_request, context) => {
  try {
    const { id } = await context.params!;
    await deleteProduct(id);
    return ok({ deleted: true });
  } catch (error) {
    return fail(error, 500);
  }
});
