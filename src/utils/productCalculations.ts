export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export function getStockStatus(stock: number, minStock = 10): StockStatus {
  if (stock <= 0) return "out_of_stock";
  if (stock <= minStock) return "low_stock";
  return "in_stock";
}

export function calculateMarginPercent(costPrice: number, sellingPrice: number): number {
  if (sellingPrice <= 0) return 0;
  return Number((((sellingPrice - costPrice) / sellingPrice) * 100).toFixed(2));
}

export function calculateGstAmount(amount: number, gstRate = 0): number {
  if (amount <= 0 || gstRate <= 0) return 0;
  return Number(((amount * gstRate) / 100).toFixed(2));
}
