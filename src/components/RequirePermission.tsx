import React from "react";
import { useMeQuery } from "@/frontend/lib/query/useAuth";

export const ROLE_HOME_MAP: Record<string, string> = {
  OWNER: "/",
  MANAGER: "/",
  CASHIER: "/pos",
  INVENTORY_MANAGER: "/products",
  ACCOUNTANT: "/finance/reports",
};

export function getHomeRouteForRole(role?: string): string {
  return (role && ROLE_HOME_MAP[role]) || "/";
}

interface AuthUserShape {
  role?: string;
  permissions?: string[];
}

export function useCan(permission: string): boolean {
  const { data } = useMeQuery();
  const user = (data?.data ?? data?.user ?? data) as AuthUserShape | undefined;
  if (!user) return false;
  if (user.role === "OWNER") return true;
  return Array.isArray(user.permissions) && user.permissions.includes(permission);
}

interface RequirePermissionProps {
  permission: string;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function RequirePermission({
  permission,
  fallback = null,
  children,
}: RequirePermissionProps) {
  const allowed = useCan(permission);
  return allowed ? <>{children}</> : <>{fallback}</>;
}
