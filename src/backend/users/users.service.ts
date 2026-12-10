import prisma from "../prisma/prisma.service";

export async function listStaff() {
  return prisma.staff.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      phone: true,
      role: true,
      email: true,
      avatar: true,
      active: true,
      createdAt: true,
    },
  });
}

export async function findUserByContact({ email, phone }) {
  return prisma.user.findFirst({
    where: email ? { email } : { phone },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
    },
  });
}
