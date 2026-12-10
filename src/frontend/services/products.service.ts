import { apiRequest } from "@/frontend/api/client";
import type { ApiResponse, Product } from "@/frontend/interface";

export async function fetchProducts(search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return apiRequest<ApiResponse & { products: Product[]; count: number }>(
    `/api/products${query}`
  );
}

export async function createProductApi(payload: Partial<Product>) {
  return apiRequest<ApiResponse & { product: Product }>("/api/products", {
    method: "POST",
    data: payload,
  });
}
