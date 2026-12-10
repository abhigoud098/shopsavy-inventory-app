import type { AxiosRequestConfig } from "axios";
import { apiClient } from "@/frontend/lib/axios";

export async function apiRequest<T = unknown>(
  url: string,
  config: AxiosRequestConfig = {}
): Promise<T> {
  const response = await apiClient.request<T>({
    url,
    ...config,
  });
  return response.data;
}
