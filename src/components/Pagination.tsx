import React from "react";
import type { PaginationMeta } from "@/frontend/lib/api/types";

interface PaginationProps {
  meta?: PaginationMeta;
  onPageChange: (page: number) => void;
}

export function Pagination({ meta, onPageChange }: PaginationProps) {
  if (!meta || meta.totalPages <= 1) return null;

  const { page, totalPages, total } = meta;

  return (
    <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-sm text-slate-300">
      <span>
        Page <strong className="text-white">{page}</strong> of{" "}
        <strong className="text-white">{totalPages}</strong> ({total} items)
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40 hover:bg-white/10 transition"
        >
          Previous
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40 hover:bg-white/10 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
