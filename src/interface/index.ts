export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string | null;
  category?: string | null;
  categoryId?: string | null;
  brand?: string | null;
  description?: string | null;
  image?: string | null;
  purchasePrice: number;
  sellingPrice: number;
  mrp: number;
  taxRate: number;
  stock: number;
  minStock: number;
  reorderQuantity: number;
  unit: string;
  supplierId?: string | null;
  location?: string | null;
  status: string;
  storeStocks?: Record<string, number> | null;
}

export interface SaleItem {
  productId: string;
  productName: string;
  sku?: string;
  quantity: number;
  unitPrice: number;
  costPrice?: number;
  discount?: number;
  taxRate?: number;
  total: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerId?: string | null;
  customerName: string;
  customerPhone?: string | null;
  cashierId?: string | null;
  cashierName?: string | null;
  date: string;
  items: SaleItem[];
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  grandTotal: number;
  paymentMethod: string;
  paymentStatus: string;
  storeId: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  address?: string | null;
  outstandingBalance: number;
  creditLimit: number;
  loyaltyPoints: number;
  totalPurchases: number;
  orderCount: number;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson?: string | null;
  phone: string;
  email?: string | null;
  gstin?: string | null;
  address?: string | null;
  paymentTerms?: string | null;
  outstandingBalance: number;
  rating: number;
}
