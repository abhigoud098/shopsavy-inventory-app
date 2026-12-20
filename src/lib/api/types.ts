export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
}

export interface ApiError {
  code: string;
  message: string;
  details?: ApiErrorDetail[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T | null;
  meta?: PaginationMeta;
  error?: ApiError | null;
}

export interface NormalizedResponse<T> {
  ok: boolean;
  data: T | null;
  meta?: PaginationMeta;
  message?: string;
  error: ApiError | null;
}
