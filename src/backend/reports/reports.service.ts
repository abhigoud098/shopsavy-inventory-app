import prisma from "../prisma/prisma.service";

export async function getSummaryReport({ storeId }: { storeId?: string } = {}) {
  const [productsCount, lowStockCount, salesAgg, expensesAgg] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { stock: { lte: 10 } } }),
    prisma.sale.aggregate({
      where: storeId ? { storeId } : undefined,
      _sum: { grandTotal: true },
      _count: { id: true },
    }),
    prisma.expense.aggregate({
      where: storeId ? { storeId } : undefined,
      _sum: { amount: true },
    }),
  ]);

  return {
    productsCount,
    lowStockCount,
    totalSales: salesAgg._sum.grandTotal ?? 0,
    salesCount: salesAgg._count.id ?? 0,
    totalExpenses: expensesAgg._sum.amount ?? 0,
  };
}
