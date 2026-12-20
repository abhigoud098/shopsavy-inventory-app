import type { BadgeVariant } from "@/components/ui/StatusBadge";
import type { StockStatus } from "./productCalculations";

export function formatProductPrice(amount: number, currency = "₹"): string {
  return `${currency}${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getStockBadgeProps(status: StockStatus): {
  label: string;
  variant: BadgeVariant;
} {
  switch (status) {
    case "out_of_stock":
      return { label: "Out of Stock", variant: "danger" };
    case "low_stock":
      return { label: "Low Stock", variant: "warning" };
    case "in_stock":
      return { label: "In Stock", variant: "success" };
  }
}
