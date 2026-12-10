import prisma from "../prisma/prisma.service";

export async function listCustomers() {
  return prisma.customer.findMany({
    include: { udharTransactions: true },
    orderBy: { name: "asc" },
  });
}
