"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/frontend/lib/axios";

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  pin: string;
  password: string;
  shopName: string;
  storeName?: string;
  gstin?: string;
  address?: string;
  invoicePrefix?: string;
}

export function useMeQuery() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      const { data } = await apiClient.get("/api/auth/me");
      return data;
    },
    retry: false,
  });
}

export function useLoginMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await apiClient.post("/api/login", payload);
      return data;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["auth", "me"] });
      void qc.invalidateQueries({ queryKey: ["store"] });
    },
  });
}

export function useSignupMutation() {
  return useMutation({
    mutationFn: async (payload: SignupPayload) => {
      const { data } = await apiClient.post("/api/signup", payload);
      return data;
    },
  });
}

export function useLogoutMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const { data } = await apiClient.post("/api/auth/logout");
      return data;
    },
    onSuccess: () => {
      qc.clear();
    },
  });
}

export function useForgotPasswordMutation() {
  return useMutation({
    mutationFn: async (payload: {
      identifier: string;
      pin: string;
      newPassword: string;
    }) => {
      const { data } = await apiClient.post("/api/auth/forgot-password", payload);
      return data;
    },
  });
}

export function useStaffLoginMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { phone: string; pin: string }) => {
      const { data } = await apiClient.post("/api/auth/staff-login", payload);
      return data;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["auth", "me"] });
      void qc.invalidateQueries({ queryKey: ["store"] });
    },
  });
}
