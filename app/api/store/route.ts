import prisma from "@/backend/prisma/prisma.service";
import { ok, fail } from "@/backend/common/response";
import { withAuthGuard } from "@/backend/guards/auth.guard";

export const dynamic = "force-dynamic";

export const GET = withAuthGuard(async (_request, context) => {
  try {
    const authUser = context.user;
    const [
      settingsRow,
      stores,
      staff,
      categories,
      suppliers,
      customers,
      products,
      batches,
      purchaseOrders,
      sales,
      stockMovements,
      expenses,
      udharTransactions,
      supplierTransactions,
      activityLogs,
    ] = await Promise.all([
      prisma.businessSetting.findUnique({ where: { id: "default" } }),
      prisma.store.findMany({
        where: { ownerId: authUser.sub },
        orderBy: { createdAt: "asc" },
      }),
      prisma.staff.findMany({ orderBy: { createdAt: "asc" } }),
      prisma.category.findMany({ orderBy: { name: "asc" } }),
      prisma.supplier.findMany({ orderBy: { name: "asc" } }),
      prisma.customer.findMany({ orderBy: { name: "asc" } }),
      prisma.product.findMany({ orderBy: { name: "asc" } }),
      prisma.batch.findMany({ orderBy: { expiryDate: "asc" } }),
      prisma.purchaseOrder.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } }),
      prisma.sale.findMany({ include: { items: true }, orderBy: { date: "desc" } }),
      prisma.stockMovement.findMany({ orderBy: { date: "desc" } }),
      prisma.expense.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.udharTransaction.findMany({ orderBy: { date: "desc" } }),
      prisma.supplierTransaction.findMany({ orderBy: { date: "desc" } }),
      prisma.activityLog.findMany({ orderBy: { timestamp: "desc" }, take: 100 }),
    ]);

    return ok({
      data: {
        settings: settingsRow
          ? {
              ...settingsRow,
              activeStoreId: stores[0]?.id || settingsRow.activeStoreId,
              stores,
            }
          : {
              shopName: "ShopSavy SuperMart",
              tagline: "",
              ownerName: "",
              phone: "",
              email: "",
              gstin: "",
              address: "",
              currency: "₹",
              currencyCode: "INR",
              timezone: "Asia/Kolkata",
              invoicePrefix: "INV-",
              defaultTaxRate: 5,
              taxInclusive: true,
              receiptFooter: "Thank you for shopping with us!",
              upiId: "",
              allowNegativeStock: false,
              defaultReorderThreshold: 10,
              expiryWarningDays: 7,
              activeStoreId: stores[0]?.id || "default_store",
              stores,
            },
        staff: staff.filter(
          (s) =>
            s.role !== "OWNER" ||
            s.email === authUser.email ||
            s.phone === authUser.phone
        ),
        categories,
        suppliers,
        customers,
        products: products.map((p) => ({
          ...p,
          category: p.categoryId,
        })),
        batches,
        purchaseOrders,
        sales,
        stockMovements,
        expenses,
        udharTransactions,
        supplierTransactions,
        activityLogs,
      },
    });
  } catch (error) {
    console.error("GET /api/store failed:", error);
    return fail(error, 500);
  }
});

export const POST = withAuthGuard(async (request: Request) => {
  try {
    const body = await request.json();
    const { action, payload } = body || {};

    switch (action) {
      case "ADD_PRODUCT": {
        const { category, ...rest } = payload;
        const created = await prisma.product.create({
          data: {
            ...rest,
            categoryId: category || rest.categoryId || null,
          },
        });
        return ok({ product: created }, 201);
      }

      case "UPDATE_PRODUCT": {
        const { id, category, ...rest } = payload;
        const updated = await prisma.product.update({
          where: { id },
          data: {
            ...rest,
            ...(category !== undefined ? { categoryId: category } : {}),
          },
        });
        return ok({ product: updated });
      }

      case "DELETE_PRODUCT": {
        await prisma.product.delete({ where: { id: payload.id } });
        return ok({ deleted: true });
      }

      case "ADD_CUSTOMER": {
        const created = await prisma.customer.create({ data: payload });
        return ok({ customer: created }, 201);
      }

      case "ADD_SUPPLIER": {
        const created = await prisma.supplier.create({ data: payload });
        return ok({ supplier: created }, 201);
      }

      case "ADD_EXPENSE": {
        const created = await prisma.expense.create({ data: payload });
        return ok({ expense: created }, 201);
      }

      case "CREATE_SALE": {
        const {
          id,
          invoiceNumber,
          customerId,
          customerName,
          customerPhone,
          cashierId,
          cashierName,
          date,
          subtotal,
          discountTotal,
          taxTotal,
          grandTotal,
          paymentMethod,
          paymentStatus,
          storeId,
          items = [],
        } = payload;
        const created = await prisma.sale.create({
          data: {
            id,
            invoiceNumber,
            customerId: customerId ?? null,
            customerName: customerName || "Walk-in Customer",
            customerPhone: customerPhone ?? null,
            cashierId: cashierId ?? null,
            cashierName: cashierName ?? null,
            date: date ? new Date(date) : new Date(),
            subtotal: subtotal ?? 0,
            discountTotal: discountTotal ?? 0,
            taxTotal: taxTotal ?? 0,
            grandTotal: grandTotal ?? 0,
            paymentMethod: paymentMethod || "CASH",
            paymentStatus: paymentStatus || "PAID",
            storeId: storeId || "default_store",
            items: {
              create: items.map((i: any) => ({
                productId: i.productId,
                productName: i.productName,
                sku: i.sku ?? null,
                quantity: i.quantity,
                unitPrice: i.unitPrice,
                costPrice: i.costPrice ?? 0,
                discount: i.discount ?? 0,
                taxRate: i.taxRate ?? 0,
                total: i.total,
              })),
            },
          },
          include: { items: true },
        });
        return ok({ sale: created }, 201);
      }

      default:
        return fail("Unsupported store action", 400);
    }
  } catch (error) {
    console.error("POST /api/store failed:", error);
    return fail(error, 500);
  }
});
