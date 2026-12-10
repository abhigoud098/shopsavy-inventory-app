import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set in .env");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const defaultCategories = [
  { id: "cat_beverages", name: "Beverages & Cold Drinks", icon: "🥤", color: "#3B82F6" },
  { id: "cat_dairy", name: "Dairy & Bakery", icon: "🥛", color: "#10B981" },
  { id: "cat_snacks", name: "Snacks & Instant Food", icon: "🍜", color: "#F59E0B" },
  { id: "cat_staples", name: "Staples & Groceries", icon: "🌾", color: "#8B5CF6" },
  { id: "cat_personal_care", name: "Personal Care & Hygiene", icon: "🧼", color: "#EC4899" },
  { id: "cat_apparel", name: "Apparel & Clothing", icon: "👕", color: "#06B6D4" },
  { id: "cat_electronics", name: "Electronics & Accessories", icon: "🔌", color: "#6366F1" },
];

async function main() {
  console.log("Seeding essential baseline data...");

  for (const cat of defaultCategories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: { name: cat.name, icon: cat.icon, color: cat.color },
      create: cat,
    });
  }

  console.log("Seeded default categories. No dummy products/sales/customers added.");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
