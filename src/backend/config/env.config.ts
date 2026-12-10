export const envConfig = {
  // Core
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || "development",
  isDev: (process.env.NODE_ENV || "development") === "development",
  isProd: process.env.NODE_ENV === "production",
  logLevel: process.env.LOG_LEVEL || "info",

  // App
  appEnv: process.env.APP_ENV || "development",
  appName: process.env.APP_NAME || "ShopSavy Inventory App",
  appShortName: process.env.APP_SHORT_NAME || "shopsavy-inventory",
  serverUrl: process.env.SERVER_URL || "http://localhost:3000",
  appPublicUrl: process.env.APP_PUBLIC_URL || "http://localhost:3000",
  timezone: process.env.TIMEZONE || "Asia/Kolkata",

  // Storage
  storageDir: process.env.STORAGE_DIR || "storage",
  storageUrl: process.env.STORAGE_URL || "",

  // Auth
  jwtSecret: process.env.JWT_SECRET || "change-this-to-a-strong-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",

  // Database
  databaseUrl: process.env.DATABASE_URL || "",
  mongodbUri: process.env.MONGODB_URI || "",
  mongodbDb: process.env.MONGODB_DB || "inventory",

  // Admin / Seed
  adminEmail: process.env.ADMIN_EMAIL || "owner@shopsavy.in",
  adminPhone: process.env.ADMIN_PHONE || "9876543210",
  adminPin: process.env.ADMIN_PIN || "1234",
};
