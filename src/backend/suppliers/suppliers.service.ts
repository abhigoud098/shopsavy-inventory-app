import prisma from "../prisma/prisma.service";

export async function listSuppliers() {
  return prisma.supplier.findMany({
    include: { transactions: true },
    orderBy: { name: "asc" },
  });
}
