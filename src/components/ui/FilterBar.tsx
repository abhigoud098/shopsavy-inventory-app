import React from "react";

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  children?: React.ReactNode;
}

export function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  children,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={searchPlaceholder}
        className="min-w-[220px] flex-1 rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none"
      />
      {children}
    </div>
  );
}
