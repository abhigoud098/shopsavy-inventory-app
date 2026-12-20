import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { api } from "@/frontend/lib/api-client";
import { getFriendlyErrorMessage } from "@/frontend/lib/api/errorMessages";
import type { PaginationMeta } from "@/frontend/lib/api/types";

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  barcode?: string | null;
}

export interface CreateProductInput {
  name: string;
  sku: string;
  price: number;
  stock: number;
  barcode?: string;
}

interface ProductsQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}

interface ProductsResult {
  items: Product[];
  meta?: PaginationMeta;
}

export function useProductsQuery(params: ProductsQueryParams = {}) {
  return useQuery<ProductsResult>({
    queryKey: ["products", params],
    queryFn: async () => {
      const qs = new URLSearchParams();
      if (params.page) qs.set("page", String(params.page));
      if (params.limit) qs.set("limit", String(params.limit));
      if (params.search) qs.set("search", params.search);
      const query = qs.toString();
      const path = query ? `/api/products?${query}` : "/api/products";

      const res = await api.get<Product[] | { products: Product[] }>(path);
      const items = Array.isArray(res.data)
        ? res.data
        : res.data?.products ?? [];

      return { items, meta: res.meta };
    },
  });
}

export function useCreateProductMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: CreateProductInput) => {
      const res = await api.post<Product>("/api/products", payload);
      return res;
    },
    onSuccess: (res) => {
      toast.success(res.message || "Product created successfully");
      void qc.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      toast.error(getFriendlyErrorMessage(error, "Failed to create product"));
    },
  });
}
