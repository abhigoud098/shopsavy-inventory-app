import type { ApiError, ApiErrorDetail, NormalizedResponse, PaginationMeta } from "./types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function normalizeDetails(raw: unknown): ApiErrorDetail[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  return raw.map((item) => {
    if (typeof item === "string") {
      return { message: item };
    }
    if (isRecord(item)) {
      return {
        field: typeof item.field === "string" ? item.field : undefined,
        message: typeof item.message === "string" ? item.message : String(item.message ?? "Invalid value"),
      };
    }
    return { message: String(item) };
  });
}

function normalizeError(body: Record<string, unknown>, status: number): ApiError {
  const rawError = body.error;
  const fallbackMessage =
    typeof body.message === "string" && body.message.trim()
      ? body.message
      : `Request failed with status ${status}`;

  // New format: error is { code, message, details? }
  if (isRecord(rawError)) {
    const code = typeof rawError.code === "string" ? rawError.code : "UNKNOWN";
    const message =
      typeof rawError.message === "string" && rawError.message.trim()
        ? rawError.message
        : fallbackMessage;
    const details = normalizeDetails(rawError.details);
    return { code, message, ...(details ? { details } : {}) };
  }

  // Old format: error is a string
  if (typeof rawError === "string" && rawError.trim()) {
    return {
      code: status === 401 ? "UNAUTHORIZED" : status === 403 ? "FORBIDDEN" : "UNKNOWN",
      message: rawError,
    };
  }

  return {
    code: status === 401 ? "UNAUTHORIZED" : status === 403 ? "FORBIDDEN" : "UNKNOWN",
    message: fallbackMessage,
  };
}

/**
 * Normalizes both OLD ({ success, ...fields } / { success: false, error: string })
 * and NEW ({ success, message?, data, meta? } / { success: false, error: { code, message, details? } })
 * API responses using HTTP status as the primary source of truth.
 */
export function normalizeResponse<T>(status: number, body: unknown): NormalizedResponse<T> {
  const isHttpOk = status >= 200 && status < 300;

  if (!isRecord(body)) {
    if (isHttpOk) {
      return {
        ok: true,
        data: (body as T) ?? null,
        error: null,
      };
    }
    return {
      ok: false,
      data: null,
      error: {
        code: status === 401 ? "UNAUTHORIZED" : status === 403 ? "FORBIDDEN" : "UNKNOWN",
        message: typeof body === "string" && body ? body : `Request failed with status ${status}`,
      },
    };
  }

  const bodySuccess = typeof body.success === "boolean" ? body.success : isHttpOk;
  const ok = isHttpOk && bodySuccess;

  if (!ok) {
    return {
      ok: false,
      data: null,
      message: typeof body.message === "string" ? body.message : undefined,
      error: normalizeError(body, status),
    };
  }

  // New format: has explicit `data` key
  if ("data" in body) {
    return {
      ok: true,
      data: (body.data as T) ?? null,
      meta: isRecord(body.meta) ? (body.meta as unknown as PaginationMeta) : undefined,
      message: typeof body.message === "string" ? body.message : undefined,
      error: null,
    };
  }

  // Old format: { success: true, ...fields } -> data = all fields except `success`
  const legacyData: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(body)) {
    if (key !== "success") {
      legacyData[key] = value;
    }
  }

  return {
    ok: true,
    data: legacyData as T,
    message: typeof body.message === "string" ? body.message : undefined,
    error: null,
  };
}
