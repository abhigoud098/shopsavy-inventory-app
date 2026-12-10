import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import {
  listSales,
  listPurchaseOrders,
} from "@/backend/orders/orders.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async (request: NextRequest) => {
  try {
    const storeId = request.nextUrl.searchParams.get("storeId") || undefined;
    const type = request.nextUrl.searchParams.get("type") || "all";

    if (type === "sales") {
      const sales = await listSales({ storeId });
      return ok({ sales, count: sales.length });
    }
    if (type === "purchase") {
      const purchaseOrders = await listPurchaseOrders({ storeId });
      return ok({ purchaseOrders, count: purchaseOrders.length });
    }

    const [sales, purchaseOrders] = await Promise.all([
      listSales({ storeId }),
      listPurchaseOrders({ storeId }),
    ]);
    return ok({ sales, purchaseOrders });
  } catch (error) {
    return fail(error, 500);
  }
});
