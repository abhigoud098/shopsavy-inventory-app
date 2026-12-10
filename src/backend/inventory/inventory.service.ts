import prisma from "../prisma/prisma.service";

export async function listBatches({ storeId }: { storeId?: string } = {}) {
  return prisma.batch.findMany({
    where: storeId ? { storeId } : undefined,
    include: { product: true },
    orderBy: { expiryDate: "asc" },
  });
}

export async function listStockMovements({
  storeId,
  productId,
}: { storeId?: string; productId?: string } = {}) {
  return prisma.stockMovement.findMany({
    where: {
      ...(storeId ? { storeId } : {}),
      ...(productId ? { productId } : {}),
    },
    orderBy: { date: "desc" },
  });
}
