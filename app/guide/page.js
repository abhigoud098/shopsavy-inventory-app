// app/guide/page.js - Retail OS User Manual & POS Keyboard Shortcuts
"use client";

import React from "react";
import Icons from "@/components/Icons";

export default function GuidePage() {
  const shortcuts = [
    { key: "F2", action: "Quick Launch POS Billing Terminal" },
    { key: "Ctrl + K", action: "Global Universal Search (Products, Bills, Customers)" },
    { key: "/", action: "Focus search bar from anywhere" },
    { key: "Esc", action: "Close any active modal or search dialog" },
    { key: "Enter", action: "Confirm scan / Add manual barcode" },
    { key: "Ctrl + P", action: "Print 80mm / 58mm Thermal Slip" },
  ];

  const workflows = [
    {
      title: "1. Rapid POS Billing Checkout",
      steps: [
        "Press F2 to open the checkout terminal.",
        "Scan barcodes with your USB handheld scanner or click the Camera button to scan with your phone/webcam.",
        "Select a customer to attach loyalty points and check their Udhar balance.",
        "Choose payment mode (Cash, UPI with live dynamic QR, Card, or Udhar).",
        "Click Complete Sale. The thermal receipt pops up instantly and stock decreases atomically.",
      ],
    },
    {
      title: "2. Customer Udhar & WhatsApp Ledger",
      steps: [
        "During POS sale, select customer and choose 'Udhar' payment mode.",
        "The customer's balance updates in their ledger.",
        "Open Customers & Udhar to view their account statement.",
        "Click 'Reminder' to open a pre-formatted WhatsApp payment link directly with balance due.",
        "Click 'Receive Pay' when the customer repays their Udhar.",
      ],
    },
    {
      title: "3. Purchase Orders & Stock Receiving",
      steps: [
        "Identify low stock items from the dashboard or click 'Auto-Generate Low Stock PO'.",
        "Dispatch PO to the vendor (e.g. Sharma Distributors).",
        "When delivery arrives, click 'Receive & Add to Stock'.",
        "Verify quantities received. Stock increments atomically and the Stock Movement Ledger logs the PURCHASE record.",
      ],
    },
    {
      title: "4. Physical Stock Audit & Reconciliation",
      steps: [
        "Open Stock Counts to start an audit session.",
        "Enter physical counts counted on store shelves.",
        "Select discrepancy reasons (Damaged, Missing/Theft, Counting correction).",
        "Click 'Apply Adjustments' to reconcile system quantities with real world inventory.",
      ],
    },
  ];

  return (
    <div className="guide-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">ShopSavy Retail OS Operating Guide</h1>
          <p className="page-subtitle">
            Everything you need to master split-second POS billing, stock auditing, supplier procurement, and Udhar ledgers
          </p>
        </div>
      </div>

      {/* Keyboard Shortcuts Card */}
      <div className="retail-card">
        <h2 className="card-title">⚡ High-Speed POS Keyboard Shortcuts</h2>
        <p className="card-sub" style={{ marginBottom: "16px" }}>
          Cashiers can bill customers without touching the mouse
        </p>

        <div className="shortcuts-grid">
          {shortcuts.map((sc, idx) => (
            <div key={idx} className="shortcut-card">
              <span className="kbd-badge">{sc.key}</span>
              <span className="shortcut-action">{sc.action}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Core Workflows */}
      <div className="workflows-grid" style={{ marginTop: "20px" }}>
        {workflows.map((wf, idx) => (
          <div key={idx} className="retail-card wf-card">
            <h3 className="wf-title">{wf.title}</h3>
            <ol className="wf-list">
              {wf.steps.map((step, sIdx) => (
                <li key={sIdx}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <style jsx>{`
        .guide-page {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .shortcuts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 12px;
        }

        .shortcut-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-muted, #f8fafc);
          border: 1px solid var(--border-subtle, #e2e8f0);
          padding: 12px 14px;
          border-radius: 8px;
          transition: background 0.15s ease, border-color 0.15s ease;
        }

        .kbd-badge {
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-strong, #cbd5e1);
          padding: 4px 10px;
          border-radius: 6px;
          font-family: monospace;
          font-weight: 800;
          font-size: 13px;
          color: var(--primary, #4f46e5);
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        .shortcut-action {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #0f172a);
        }

        .workflows-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 16px;
        }

        .wf-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 12px;
          padding: 20px;
        }

        .wf-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
          border-bottom: 1px solid var(--border-subtle, #f1f5f9);
          padding-bottom: 8px;
        }

        .wf-list {
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
          color: var(--text-body, #334155);
          line-height: 1.6;
        }

        .wf-list li {
          color: var(--text-body, #334155);
        }

        /* Explicit Dark Mode Overrides */
        :global([data-theme="dark"]) .shortcut-card {
          background: #111827 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .kbd-badge {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #818cf8 !important;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important;
        }

        :global([data-theme="dark"]) .shortcut-action {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .wf-card {
          background: #111827 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .wf-title {
          color: #f8fafc !important;
          border-bottom-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .wf-list,
        :global([data-theme="dark"]) .wf-list li {
          color: #cbd5e1 !important;
        }
      `}</style>
    </div>
  );
}
