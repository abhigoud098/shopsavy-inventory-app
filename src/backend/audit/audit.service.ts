import prisma from "../prisma/prisma.service";

export async function listActivityLogs(limit = 50) {
  return prisma.activityLog.findMany({
    orderBy: { timestamp: "desc" },
    take: limit,
  });
}

export async function logActivity({ id, actor, role, action, details }) {
  return prisma.activityLog.create({
    data: {
      id: id ?? `act_${Date.now()}`,
      actor,
      role,
      action,
      details,
    },
  });
}
