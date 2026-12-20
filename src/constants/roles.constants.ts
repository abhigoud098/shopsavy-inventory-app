export const ROLES = {
  OWNER: "OWNER",
  MANAGER: "MANAGER",
  CASHIER: "CASHIER",
  INVENTORY_MANAGER: "INVENTORY_MANAGER",
  ACCOUNTANT: "ACCOUNTANT",
} as const;

export type RoleType = (typeof ROLES)[keyof typeof ROLES];

export const ROLE_ALLOWED_ROUTES: Record<string, string[]> = {
  OWNER: ["*"],
  MANAGER: [
    "/",
    "/pos",
    "/sales",
    "/customers",
    "/products",
    "/inventory/ledger",
    "/inventory/stock-count",
    "/inventory/batches",
    "/inventory/transfers",
    "/purchasing/suppliers",
    "/purchasing/orders",
    "/finance/expenses",
    "/finance/reports",
    "/manage/activity",
    "/guide",
    "/report",
  ],
  CASHIER: ["/pos", "/sales", "/customers", "/guide", "/report"],
  INVENTORY_MANAGER: [
    "/",
    "/products",
    "/inventory/ledger",
    "/inventory/stock-count",
    "/inventory/batches",
    "/inventory/transfers",
    "/purchasing/suppliers",
    "/purchasing/orders",
    "/guide",
    "/report",
  ],
  ACCOUNTANT: [
    "/",
    "/sales",
    "/customers",
    "/purchasing/orders",
    "/finance/expenses",
    "/finance/reports",
    "/guide",
    "/report",
  ],
};

export const ROLE_DEFAULT_HOME: Record<string, string> = {
  OWNER: "/",
  MANAGER: "/",
  CASHIER: "/pos",
  INVENTORY_MANAGER: "/products",
  ACCOUNTANT: "/finance/reports",
};

export function canAccessRoute(role: string | undefined, href: string): boolean {
  const r = role || "OWNER";
  const allowed = ROLE_ALLOWED_ROUTES[r];
  if (!allowed) return true;
  if (allowed.includes("*")) return true;
  return allowed.includes(href);
}
