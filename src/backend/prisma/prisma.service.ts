import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { envConfig } from "../config/env.config";

const globalForPrisma = globalThis;

function createPrismaClient() {
  const pool = new Pool({ connectionString: envConfig.databaseUrl });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({
    adapter,
    log: envConfig.isDev ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (!envConfig.isProd) {
  globalForPrisma.prisma = prisma;
}

export default prisma;
