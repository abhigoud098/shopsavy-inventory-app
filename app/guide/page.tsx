"use client";

import React, { useState } from "react";
import Link from "next/link";
import Icons from "@/components/Icons";

interface ShortcutItem {
  keys: string[];
  action: string;
  category: "Navigation" | "POS Billing" | "Modals & Print";
}

interface WorkflowItem {
  tag: string;
  title: string;
  href: string;
  cta: string;
  steps: string[];
}

const SHORTCUTS: ShortcutItem[] = [
  { keys: ["F2"], action: "Quick Launch POS Billing Terminal", category: "Navigation" },
  { keys: ["Ctrl", "K"], action: "Global Search (Products, Bills, Customers)", category: "Navigation" },
  { keys: ["/"], action: "Focus Search Input from Anywhere", category: "Navigation" },
  { keys: ["Enter"], action: "Confirm Barcode Scan / Add Item to Cart", category: "POS Billing" },
  { keys: ["Ctrl", "P"], action: "Print 80mm / 58mm Thermal Receipt", category: "Modals & Print" },
  { keys: ["Esc"], action: "Close Active Modal or Search Dialog", category: "Modals & Print" },
];

const WORKFLOWS: WorkflowItem[] = [
  {
    tag: "POS Terminal",
    title: "1. Rapid POS Billing Checkout",
    href: "/pos",
    cta: "Open POS",
    steps: [
      "Press F2 or click POS Billing to open the checkout terminal.",
      "Scan barcodes with a USB scanner, camera scanner, or search by product name.",
      "Attach a customer to earn loyalty points or check their Udhar balance.",
      "Select Cash, UPI QR, Card, or Udhar and click Complete Sale.",
    ],
  },
  {
    tag: "Customers & Udhar",
    title: "2. Customer Credit & Repayments",
    href: "/customers",
    cta: "Open Customers",
    steps: [
      "Choose Udhar during POS checkout to add the bill to the customer's credit balance.",
      "Open Customers & Udhar to inspect account statements and dues.",
      "Send a pre-formatted WhatsApp payment reminder with your store UPI ID.",
      "Record repayments via Receive Pay to update the balance immediately.",
    ],
  },
  {
    tag: "Purchasing",
    title: "3. Purchase Orders & Receiving",
    href: "/purchasing/orders",
    cta: "Open Orders",
    steps: [
      "Check low-stock items on the Dashboard or click Auto-Generate Low Stock PO.",
      "Send the Purchase Order to your supplier with expected delivery date.",
      "When stock arrives, click Receive & Add to Stock and verify quantities.",
      "Inventory increments automatically and logs a PURCHASE ledger entry.",
    ],
  },
  {
    tag: "Inventory",
    title: "4. Physical Stock Audit & Ledger",
    href: "/inventory/stock-count",
    cta: "Open Stock Count",
    steps: [
      "Open Stock Counts to start a shelf-by-shelf physical count.",
      "Enter actual counted quantities next to system stock.",
      "Select discrepancy reasons (Damaged, Missing, Counting Correction).",
      "Apply adjustments to reconcile inventory and record an audit trail.",
    ],
  },
];

export default function GuidePage() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredShortcuts = SHORTCUTS.filter(
    (s) =>
      !q ||
      s.action.toLowerCase().includes(q) ||
      s.keys.join(" ").toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
  );

  const filteredWorkflows = WORKFLOWS.filter(
    (w) =>
      !q ||
      w.title.toLowerCase().includes(q) ||
      w.tag.toLowerCase().includes(q) ||
      w.steps.some((st) => st.toLowerCase().includes(q))
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Operating Guide &amp; Shortcuts
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Master keyboard-first POS billing, stock audits, purchase orders, and Udhar ledgers.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter shortcuts or guides..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Keyboard Shortcuts Section */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Icons.POS size={18} color="#4f46e5" />
              Keyboard Shortcuts
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Speed up checkout and navigation without reaching for the mouse
            </p>
          </div>
          <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5 text-xs font-semibold">
            {filteredShortcuts.length} shortcuts
          </span>
        </div>

        {filteredShortcuts.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">No shortcuts match &ldquo;{query}&rdquo;.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredShortcuts.map((sc, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-4 py-3 hover:border-indigo-300 dark:hover:border-indigo-700 transition"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {sc.category}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5">
                    {sc.action}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {sc.keys.map((k, kIdx) => (
                    <React.Fragment key={kIdx}>
                      {kIdx > 0 && <span className="text-xs text-slate-400">+</span>}
                      <kbd className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300 shadow-xs">
                        {k}
                      </kbd>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Workflows Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredWorkflows.map((wf, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 text-xs font-semibold">
                  {wf.tag}
                </span>
                <Link
                  href={wf.href}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  {wf.cta} →
                </Link>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
                {wf.title}
              </h3>
              <ol className="space-y-2.5">
                {wf.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200">
                      {sIdx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
