"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/frontend/lib/axios";
import type { Product } from "@/frontend/interface";

export function useProductsQuery(search?: string) {
  return useQuery({
    queryKey: ["products", search || ""],
    queryFn: async () => {
      const { data } = await apiClient.get("/api/products", {
        params: search ? { search } : undefined,
      });
      return data.products as Product[];
    },
  });
}

export function useCreateProductMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Product>) => {
      const { data } = await apiClient.post("/api/products", payload);
      return data.product as Product;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["products"] });
      void qc.invalidateQueries({ queryKey: ["store"] });
    },
  });
}

export function useStoreQuery() {
  return useQuery({
    queryKey: ["store"],
    queryFn: async () => {
      const { data } = await apiClient.get("/api/store");
      return data.data;
    },
  });
}
