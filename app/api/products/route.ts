import { NextRequest } from "next/server";
import { withAuthGuard } from "@/backend/guards/auth.guard";
import { ok, fail } from "@/backend/common/response";
import {
  listProducts,
  createProduct,
} from "@/backend/products/products.service";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async (request: NextRequest) => {
  try {
    const { searchParams } = request.nextUrl;
    const categoryId = searchParams.get("categoryId") || undefined;
    const search = searchParams.get("search") || undefined;
    const products = await listProducts({ categoryId, search });
    return ok({ products, count: products.length });
  } catch (error) {
    return fail(error, 500);
  }
});

export const POST = withAuthGuard(async (request: NextRequest) => {
  try {
    const body = await request.json();
    if (!body?.name || !body?.sku) {
      return fail("Product name and SKU are required", 400);
    }
    const price = Number(body.sellingPrice ?? 0);
    const stock = Number(body.stock ?? 0);
    if (price < 0 || stock < 0) {
      return fail("Price and stock cannot be negative", 400);
    }
    const product = await createProduct({
      id: body.id || `prod_${Date.now()}`,
      name: body.name,
      sku: body.sku,
      barcode: body.barcode ?? null,
      categoryId: body.categoryId ?? body.category ?? null,
      brand: body.brand ?? null,
      description: body.description ?? null,
      purchasePrice: Number(body.purchasePrice ?? 0),
      sellingPrice: price,
      mrp: Number(body.mrp ?? price),
      taxRate: Number(body.taxRate ?? 0),
      stock,
      minStock: Number(body.minStock ?? 10),
      reorderQuantity: Number(body.reorderQuantity ?? 20),
      unit: body.unit || "pcs",
      supplierId: body.supplierId ?? null,
      location: body.location ?? null,
      status: stock <= 0 ? "OUT_OF_STOCK" : "IN_STOCK",
    });
    return ok({ product }, 201);
  } catch (error) {
    return fail(error, 500);
  }
});
