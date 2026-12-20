"use client";

import React from "react";

export default function InventoryBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900"
    >
      {/* Subtle Blueprint Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(129, 140, 248, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(129, 140, 248, 0.25) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Glowing Theme Gradient Orbs */}
      <div className="animate-pulse-blob absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-600/35 blur-3xl" />
      <div className="animate-pulse-blob absolute top-1/3 -right-28 h-[30rem] w-[30rem] rounded-full bg-violet-600/30 blur-3xl" />
      <div className="animate-pulse-blob absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-sky-500/20 blur-3xl" />
    </div>
  );
}
