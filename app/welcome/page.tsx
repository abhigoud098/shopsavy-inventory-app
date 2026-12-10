"use client";

import React from "react";
import Link from "next/link";
import InventoryBackdrop from "@/components/InventoryBackdrop";

const features = [
  {
    title: "High-Speed POS Billing",
    desc: "Barcode scan, split tender (Cash, UPI QR, Card, Udhar), parked carts, and 80mm thermal receipts.",
    tag: "POS Terminal",
  },
  {
    title: "Real-Time Inventory Control",
    desc: "Track SKUs, batches, expiry alerts, stock counts, and immutable stock movement ledgers.",
    tag: "Inventory",
  },
  {
    title: "Customers & Udhar Ledger",
    desc: "Manage credit limits, customer balances, loyalty points, and 1-click payment reminders.",
    tag: "CRM & Credit",
  },
  {
    title: "Suppliers & Purchase Orders",
    desc: "Draft POs, receive goods directly into stock, and track supplier payables.",
    tag: "Procurement",
  },
  {
    title: "Finance, Expenses & GST",
    desc: "Live Gross & Net Profit, operating expenses, inventory valuation, and tax summaries.",
    tag: "Accounting",
  },
  {
    title: "Multi-Store & Staff Access",
    desc: "Manage multiple store branches, staff PINs, role-based permissions, and activity audit logs.",
    tag: "Operations",
  },
];

export default function WelcomeLandingPage() {
  return (
    <div className="relative min-h-screen text-white">
      <InventoryBackdrop />
      {/* Top SaaS Navigation */}
      <header className="sticky top-0 z-30 bg-slate-950/75 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30">
              S
            </div>
            <span className="font-bold text-lg tracking-tight text-white">ShopSavy</span>
            <span className="hidden sm:inline-block rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-xs font-semibold">
              Retail OS
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2 text-sm font-semibold text-indigo-100 hover:bg-white/10 transition"
            >
              Admin Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition"
            >
              Register Store
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-14 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-4 py-1.5 text-xs font-semibold text-indigo-200 mb-6">
          All-in-One Retail Operating System
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Modern Retail Inventory &amp; POS SaaS Built for Speed
        </h1>
        <p className="mt-5 text-base sm:text-lg text-indigo-100/80 max-w-2xl mx-auto leading-relaxed">
          Register your store in 30 seconds, sign in with your secure admin
          account, and manage billing, stock, suppliers, Udhar credit, and
          financial reports in real time.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition"
          >
            Create Your Store Account →
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition"
          >
            Sign In to Dashboard
          </Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-slate-900/75 backdrop-blur-xl rounded-2xl border border-white/15 hover:border-indigo-400/40 p-6 shadow-xl transition"
            >
              <span className="inline-block rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-1 text-xs font-semibold mb-3">
                {f.tag}
              </span>
              <h3 className="text-base font-bold text-white mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-950/75 backdrop-blur-md py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-indigo-200">
          <span>© {new Date().getFullYear()} ShopSavy Retail OS</span>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-white transition">
              Admin Sign In
            </Link>
            <Link href="/signup" className="hover:text-white transition">
              Register Store
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
