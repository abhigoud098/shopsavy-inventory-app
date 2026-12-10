import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const spec = {
    openapi: "3.0.3",
    info: {
      title: "ShopSavy Retail OS API",
      version: "1.0.0",
      description:
        "PostgreSQL + Prisma + JWT-secured REST API for ShopSavy Retail OS. Sign in via POST /api/login first to set the HTTP-only session cookies for protected endpoints.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local Development Backend",
      },
    ],
    tags: [
      { name: "Auth", description: "Registration, Login, Refresh & Session" },
      { name: "Store", description: "Unified Store Hydration & Sync" },
      { name: "Products", description: "Product Catalog & Stock CRUD" },
      { name: "Orders", description: "Sales & Purchase Orders" },
      { name: "Customers", description: "Customers & Udhar Credit" },
      { name: "Suppliers", description: "Suppliers & Payables" },
      { name: "Inventory", description: "Batches, Stock Movements, Categories, Stores" },
      { name: "Expenses", description: "Operating Expenses" },
      { name: "Reports", description: "Financial Summary & Activity Audit Logs" },
    ],
    paths: {
      "/api/signup": {
        post: {
          tags: ["Auth"],
          summary: "Register Admin Owner & Initial Shop",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "phone", "pin", "password", "shopName"],
                  properties: {
                    name: { type: "string", example: "Store Owner" },
                    email: { type: "string", example: "owner@example.com" },
                    phone: { type: "string", example: "9000000000" },
                    pin: { type: "string", example: "1234" },
                    password: { type: "string", example: "Password123!" },
                    shopName: { type: "string", example: "Retail Mart" },
                    storeName: { type: "string", example: "Main Branch" },
                    gstin: { type: "string", example: "22AAAAA0000A1Z5" },
                    address: { type: "string", example: "123 Market Street" },
                    invoicePrefix: { type: "string", example: "INV-" },
                  },
                },
              },
            },
          },
          responses: {
            "201": { description: "Account and store created" },
            "400": { description: "Validation error" },
            "409": { description: "Account already exists" },
          },
        },
      },
      "/api/login": {
        post: {
          tags: ["Auth"],
          summary: "Admin Sign In (sets 15m access + 7d refresh HTTP-only cookies)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["identifier", "password"],
                  properties: {
                    identifier: { type: "string", example: "owner@example.com" },
                    password: { type: "string", example: "Password123!" },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "Signed in successfully" },
            "401": { description: "Invalid credentials" },
          },
        },
      },
      "/api/auth/me": {
        get: {
          tags: ["Auth"],
          summary: "Get current authenticated user",
          responses: {
            "200": { description: "Authenticated user payload" },
            "401": { description: "Unauthorized" },
          },
        },
      },
      "/api/auth/refresh": {
        post: {
          tags: ["Auth"],
          summary: "Refresh 15-minute access token using 7-day refresh cookie",
          responses: {
            "200": { description: "Access token refreshed" },
            "401": { description: "Invalid or expired refresh token" },
          },
        },
      },
      "/api/auth/logout": {
        post: {
          tags: ["Auth"],
          summary: "Sign out and clear auth cookies",
          responses: { "200": { description: "Signed out" } },
        },
      },
      "/api/store": {
        get: {
          tags: ["Store"],
          summary: "Hydrate full store state from PostgreSQL",
          responses: {
            "200": { description: "Store data loaded" },
            "401": { description: "Unauthorized" },
          },
        },
        post: {
          tags: ["Store"],
          summary: "Execute store mutation action",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["action", "payload"],
                  properties: {
                    action: {
                      type: "string",
                      enum: [
                        "ADD_PRODUCT",
                        "UPDATE_PRODUCT",
                        "DELETE_PRODUCT",
                        "ADD_CUSTOMER",
                        "ADD_SUPPLIER",
                        "ADD_EXPENSE",
                        "CREATE_SALE",
                      ],
                    },
                    payload: { type: "object" },
                  },
                },
              },
            },
          },
          responses: {
            "200": { description: "Action applied" },
            "401": { description: "Unauthorized" },
          },
        },
      },
      "/api/products": {
        get: {
          tags: ["Products"],
          summary: "List all products",
          parameters: [
            { name: "categoryId", in: "query", schema: { type: "string" } },
            { name: "search", in: "query", schema: { type: "string" } },
          ],
          responses: { "200": { description: "Products list" }, "401": { description: "Unauthorized" } },
        },
        post: {
          tags: ["Products"],
          summary: "Create a new product",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "sku"],
                  properties: {
                    name: { type: "string", example: "Coca Cola 500ml" },
                    sku: { type: "string", example: "CC-500" },
                    purchasePrice: { type: "number", example: 30 },
                    sellingPrice: { type: "number", example: 40 },
                    stock: { type: "integer", example: 50 },
                  },
                },
              },
            },
          },
          responses: { "201": { description: "Product created" }, "401": { description: "Unauthorized" } },
        },
      },
      "/api/products/{id}": {
        get: {
          tags: ["Products"],
          summary: "Get product by ID",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { "200": { description: "Product found" }, "404": { description: "Not found" } },
        },
        patch: {
          tags: ["Products"],
          summary: "Update product by ID",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { "200": { description: "Product updated" } },
        },
        delete: {
          tags: ["Products"],
          summary: "Delete product by ID",
          parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
          responses: { "200": { description: "Product deleted" } },
        },
      },
      "/api/orders": {
        get: {
          tags: ["Orders"],
          summary: "List sales and purchase orders",
          parameters: [
            { name: "storeId", in: "query", schema: { type: "string" } },
            { name: "type", in: "query", schema: { type: "string", enum: ["all", "sales", "purchase"] } },
          ],
          responses: { "200": { description: "Orders list" } },
        },
      },
      "/api/customers": {
        get: {
          tags: ["Customers"],
          summary: "List customers with Udhar transactions",
          responses: { "200": { description: "Customers list" } },
        },
        post: {
          tags: ["Customers"],
          summary: "Create a new customer",
          responses: { "201": { description: "Customer created" } },
        },
      },
      "/api/suppliers": {
        get: {
          tags: ["Suppliers"],
          summary: "List suppliers with transactions",
          responses: { "200": { description: "Suppliers list" } },
        },
        post: {
          tags: ["Suppliers"],
          summary: "Create a new supplier",
          responses: { "201": { description: "Supplier created" } },
        },
      },
      "/api/inventory": {
        get: {
          tags: ["Inventory"],
          summary: "List batches, stock movements, categories, and stores",
          parameters: [
            { name: "storeId", in: "query", schema: { type: "string" } },
            { name: "productId", in: "query", schema: { type: "string" } },
          ],
          responses: { "200": { description: "Inventory details" } },
        },
      },
      "/api/expenses": {
        get: {
          tags: ["Expenses"],
          summary: "List operating expenses",
          parameters: [{ name: "storeId", in: "query", schema: { type: "string" } }],
          responses: { "200": { description: "Expenses list" } },
        },
        post: {
          tags: ["Expenses"],
          summary: "Record a new expense",
          responses: { "201": { description: "Expense created" } },
        },
      },
      "/api/reports": {
        get: {
          tags: ["Reports"],
          summary: "Get financial summary and activity audit logs",
          parameters: [{ name: "storeId", in: "query", schema: { type: "string" } }],
          responses: { "200": { description: "Summary report & audit logs" } },
        },
      },
    },
  };

  return NextResponse.json(spec);
}
