"use client";

import React from "react";

export default function ShopSavyLoader({
  label = "Loading ShopSavy...",
}: {
  label?: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-slate-950/30 backdrop-blur-xs">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-indigo-200/40 border-t-indigo-600 animate-spin" />
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-base shadow-lg shadow-indigo-600/30">
          S
        </div>
      </div>
      <p className="text-sm font-semibold text-white drop-shadow-sm">{label}</p>
    </div>
  );
}
