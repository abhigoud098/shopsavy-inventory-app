import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiRequestError } from "./ApiRequestError";

export const ERROR_CODE_MESSAGES: Record<string, string> = {
  INVALID_CREDENTIALS: "Invalid email/phone or password. Please try again.",
  TOKEN_EXPIRED: "Your session has expired. Please sign in again.",
  UNAUTHORIZED: "Please sign in to continue.",
  FORBIDDEN: "You do not have permission to perform this action.",
  VALIDATION_ERROR: "Please check the highlighted fields and try again.",
  NOT_FOUND: "The requested record was not found.",
  CONFLICT: "This record already exists or conflicts with existing data.",
  RATE_LIMITED: "Too many requests. Please wait a moment and try again.",
  INTERNAL_ERROR: "Something went wrong on the server. Please try again later.",
  UNKNOWN: "An unexpected error occurred.",
};

export function getFriendlyErrorMessage(error: unknown, fallback?: string): string {
  if (error instanceof ApiRequestError) {
    if (error.details && error.details.length > 0) {
      return error.details.map((d) => d.message).join(", ");
    }
    return ERROR_CODE_MESSAGES[error.code] || error.message || fallback || ERROR_CODE_MESSAGES.UNKNOWN;
  }
  if (error instanceof Error) {
    return error.message || fallback || ERROR_CODE_MESSAGES.UNKNOWN;
  }
  return fallback || ERROR_CODE_MESSAGES.UNKNOWN;
}

export function applyFormValidationErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>
): boolean {
  if (!(error instanceof ApiRequestError) || !error.details?.length) {
    return false;
  }

  let mapped = false;
  for (const detail of error.details) {
    if (detail.field) {
      setError(detail.field as Path<TFieldValues>, {
        type: "server",
        message: detail.message,
      });
      mapped = true;
    }
  }
  return mapped;
}
