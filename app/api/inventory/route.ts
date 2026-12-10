import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import {
  listBatches,
  listStockMovements,
} from "@/backend/inventory/inventory.service";
import prisma from "@/backend/prisma/prisma.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async (request: NextRequest) => {
  try {
    const storeId = request.nextUrl.searchParams.get("storeId") || undefined;
    const productId = request.nextUrl.searchParams.get("productId") || undefined;

    const [batches, stockMovements, categories, stores] = await Promise.all([
      listBatches({ storeId }),
      listStockMovements({ storeId, productId }),
      prisma.category.findMany({ orderBy: { name: "asc" } }),
      prisma.store.findMany({ orderBy: { createdAt: "asc" } }),
    ]);

    return ok({ batches, stockMovements, categories, stores });
  } catch (error) {
    return fail(error, 500);
  }
});
