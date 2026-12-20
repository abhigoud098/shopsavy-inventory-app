export const APP_ROUTES = {
  HOME: "/",
  POS: "/pos",
  PRODUCTS: "/products",
  SALES: "/sales",
  CUSTOMERS: "/customers",
  BATCHES: "/inventory/batches",
  LEDGER: "/inventory/ledger",
  STOCK_COUNT: "/inventory/stock-count",
  TRANSFERS: "/inventory/transfers",
  PURCHASE_ORDERS: "/purchasing/orders",
  SUPPLIERS: "/purchasing/suppliers",
  EXPENSES: "/finance/expenses",
  FINANCE_REPORTS: "/finance/reports",
  STAFF: "/manage/staff",
  SETTINGS: "/manage/settings",
  ACTIVITY: "/manage/activity",
  LOGIN: "/login",
  SIGNUP: "/signup",
} as const;

export const CURRENCY_SYMBOL = "₹";
export const DEFAULT_STORE_ID = "store_bhopal_main";
