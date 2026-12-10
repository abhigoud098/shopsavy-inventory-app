import prisma from "../prisma/prisma.service";

export async function listSales({ storeId }: { storeId?: string } = {}) {
  return prisma.sale.findMany({
    where: storeId ? { storeId } : undefined,
    include: { items: true, customer: true },
    orderBy: { date: "desc" },
  });
}

export async function createSale(saleData: any, items: any[] = []) {
  return prisma.sale.create({
    data: {
      ...saleData,
      items: { create: items },
    },
    include: { items: true },
  });
}

export async function listPurchaseOrders({ storeId }: { storeId?: string } = {}) {
  return prisma.purchaseOrder.findMany({
    where: storeId ? { storeId } : undefined,
    include: { items: true, supplier: true },
    orderBy: { createdAt: "desc" },
  });
}
