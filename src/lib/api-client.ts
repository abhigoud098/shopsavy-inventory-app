import { toast } from "sonner";
import { appConfig } from "@/frontend/config";
import { getQueryClient } from "@/frontend/lib/queryClient";
import { ApiRequestError } from "./api/ApiRequestError";
import { ERROR_CODE_MESSAGES } from "./api/errorMessages";
import { normalizeResponse } from "./api/normalizeResponse";
import type { NormalizedResponse } from "./api/types";

export type ApiVersion = "legacy" | "v1";

export function getApiVersion(): ApiVersion {
  const raw = import.meta.env.NEXT_PUBLIC_API_VERSION;
  return raw === "v1" ? "v1" : "legacy";
}

function buildUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const base = appConfig.apiBaseUrl.replace(/\/+$/, "");
  const version = getApiVersion();

  let normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (version === "v1" && normalizedPath.startsWith("/api/") && !normalizedPath.startsWith("/api/v1/")) {
    normalizedPath = normalizedPath.replace(/^\/api\//, "/api/v1/");
  }

  return `${base}${normalizedPath}`;
}

const AUTH_BYPASS_PATHS = ["/api/login", "/api/signup", "/api/auth/refresh", "/shop/auth/login", "/shop/auth/register", "/shop/auth/refresh"];

let refreshInFlight: Promise<boolean> | null = null;

async function performRefresh(): Promise<boolean> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    try {
      const res = await fetch(buildUrl("/api/auth/refresh"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
      });
      return res.ok;
    } catch {
      return false;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

function handleUnauthorizedRedirect(): void {
  const qc = getQueryClient();
  qc.clear();
  if (typeof window !== "undefined" && window.location.pathname !== "/login") {
    window.location.replace("/login");
  }
}

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  _retried?: boolean;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {}
): Promise<NormalizedResponse<T>> {
  const { body, headers, _retried = false, ...rest } = options;

  const response = await fetch(buildUrl(path), {
    ...rest,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let parsedBody: unknown = null;
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }
  } else {
    const text = await response.text();
    parsedBody = text || null;
  }

  const normalized = normalizeResponse<T>(response.status, parsedBody);

  // Handle 401: refresh once for non-auth routes or TOKEN_EXPIRED
  const isAuthRoute = AUTH_BYPASS_PATHS.some((p) => path.includes(p));
  if (
    response.status === 401 &&
    !_retried &&
    (!isAuthRoute || normalized.error?.code === "TOKEN_EXPIRED")
  ) {
    const refreshed = await performRefresh();
    if (refreshed) {
      return apiRequest<T>(path, { ...options, _retried: true });
    }
    handleUnauthorizedRedirect();
  }

  // Handle 403: show no-permission toast, do NOT logout
  if (response.status === 403) {
    toast.error(normalized.error?.message || ERROR_CODE_MESSAGES.FORBIDDEN);
  }

  if (!normalized.ok) {
    throw new ApiRequestError({
      status: response.status,
      code: normalized.error?.code || "UNKNOWN",
      message: normalized.error?.message || ERROR_CODE_MESSAGES.UNKNOWN,
      details: normalized.error?.details,
    });
  }

  return normalized;
}

export const api = {
  get: <T>(path: string, options?: ApiRequestOptions) =>
    apiRequest<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    apiRequest<T>(path, { ...options, method: "POST", body }),
  put: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    apiRequest<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(path: string, body?: unknown, options?: ApiRequestOptions) =>
    apiRequest<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: ApiRequestOptions) =>
    apiRequest<T>(path, { ...options, method: "DELETE" }),
};
