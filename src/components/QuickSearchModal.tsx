// components/QuickSearchModal.js
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Icons from "./Icons";

export default function QuickSearchModal({ products = [], sales = [], customers = [], suppliers = [], onClose }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const q = query.toLowerCase().trim();

  // Search matches
  const matchedProducts = q
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            (p.barcode && p.barcode.includes(q))
        )
        .slice(0, 4)
    : [];

  const matchedSales = q
    ? sales
        .filter(
          (s) =>
            s.invoiceNumber.toLowerCase().includes(q) ||
            (s.customerName && s.customerName.toLowerCase().includes(q))
        )
        .slice(0, 3)
    : [];

  const matchedCustomers = q
    ? customers
        .filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            (c.phone && c.phone.includes(q))
        )
        .slice(0, 3)
    : [];

  const matchedSuppliers = q
    ? suppliers
        .filter(
          (sup) =>
            sup.name.toLowerCase().includes(q) ||
            (sup.contactPerson && sup.contactPerson.toLowerCase().includes(q))
        )
        .slice(0, 3)
    : [];

  const allResults = [
    ...matchedProducts.map((p) => ({
      type: "Product",
      title: p.name,
      sub: `SKU: ${p.sku} • Stock: ${p.stock} • ₹${p.sellingPrice}`,
      icon: <Icons.Package size={16} color="#4F46E5" />,
      url: `/products`,
    })),
    ...matchedSales.map((s) => ({
      type: "Invoice",
      title: `#${s.invoiceNumber} - ₹${s.grandTotal}`,
      sub: `${s.customerName} • ${s.paymentMethod} • ${new Date(s.date).toLocaleDateString()}`,
      icon: <Icons.FileText size={16} color="#10B981" />,
      url: `/sales`,
    })),
    ...matchedCustomers.map((c) => ({
      type: "Customer",
      title: c.name,
      sub: `Phone: ${c.phone} • Udhar: ₹${c.outstandingBalance}`,
      icon: <Icons.Users size={16} color="#F59E0B" />,
      url: `/customers`,
    })),
    ...matchedSuppliers.map((sup) => ({
      type: "Supplier",
      title: sup.name,
      sub: `Contact: ${sup.contactPerson} • Due: ₹${sup.outstandingBalance}`,
      icon: <Icons.Truck size={16} color="#8B5CF6" />,
      url: `/purchasing/suppliers`,
    })),
  ];

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, allResults.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + allResults.length) % Math.max(1, allResults.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (allResults[selectedIndex]) {
        router.push(allResults[selectedIndex].url);
        onClose();
      }
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  const handleSelectResult = (item) => {
    router.push(item.url);
    onClose();
  };

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrapper">
          <Icons.Search size={20} color="#64748B" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products, invoices, customers, suppliers... (Ctrl+K)"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            className="search-input"
          />
          <span className="kbd-shortcut">ESC to close</span>
        </div>

        <div className="search-results-list">
          {query.trim() === "" ? (
            <div className="quick-links">
              <span className="section-label">Quick Jump</span>
              <div className="quick-grid">
                <button onClick={() => { router.push("/pos"); onClose(); }} className="quick-card">
                  <Icons.POS size={18} color="#4F46E5" />
                  <span>Open POS Checkout (F2)</span>
                </button>
                <button onClick={() => { router.push("/products"); onClose(); }} className="quick-card">
                  <Icons.Package size={18} color="#10B981" />
                  <span>Manage Products</span>
                </button>
                <button onClick={() => { router.push("/inventory/ledger"); onClose(); }} className="quick-card">
                  <Icons.Layers size={18} color="#F59E0B" />
                  <span>Stock Ledger</span>
                </button>
                <button onClick={() => { router.push("/customers"); onClose(); }} className="quick-card">
                  <Icons.Users size={18} color="#EC4899" />
                  <span>Customers & Udhar</span>
                </button>
              </div>
            </div>
          ) : allResults.length === 0 ? (
            <div className="no-results">
              <Icons.Search size={32} color="#94A3B8" />
              <p>No results found for &ldquo;{query}&rdquo;</p>
            </div>
          ) : (
            allResults.map((item, idx) => (
              <div
                key={idx}
                className={`result-row ${idx === selectedIndex ? "selected" : ""}`}
                onClick={() => handleSelectResult(item)}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div className="result-icon">{item.icon}</div>
                <div className="result-details">
                  <div className="result-top">
                    <span className="result-title">{item.title}</span>
                    <span className="result-badge">{item.type}</span>
                  </div>
                  <span className="result-sub">{item.sub}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <style jsx>{`
        .search-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 80px;
          z-index: 9999;
        }

        .search-modal {
          background: #ffffff;
          border-radius: 12px;
          width: 100%;
          max-width: 580px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }

        .search-input-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 15px;
          color: #0f172a;
          background: transparent;
        }

        .kbd-shortcut {
          font-size: 11px;
          color: #94a3b8;
          background: #ffffff;
          padding: 3px 6px;
          border-radius: 4px;
          border: 1px solid #e2e8f0;
        }

        .search-results-list {
          max-height: 380px;
          overflow-y: auto;
          padding: 8px;
        }

        .quick-links {
          padding: 12px 14px;
        }

        .section-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: #64748b;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
          display: block;
        }

        .quick-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .quick-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #1e293b;
          cursor: pointer;
          transition: all 0.15s;
          text-align: left;
        }

        .quick-card:hover {
          background: #f1f5f9;
          border-color: #cbd5e1;
        }

        .result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.1s;
        }

        .result-row.selected {
          background: #eef2ff;
        }

        .result-icon {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .result-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .result-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .result-title {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
        }

        .result-badge {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          padding: 2px 6px;
          background: #f1f5f9;
          border-radius: 4px;
          color: #475569;
        }

        .result-sub {
          font-size: 12px;
          color: #64748b;
        }

        .no-results {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          color: #64748b;
          font-size: 13px;
          gap: 10px;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .search-modal {
          background: #111827;
          border-color: #374151;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        }

        :global([data-theme="dark"]) .search-input-wrapper {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .search-input {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .search-input::placeholder {
          color: #64748b;
        }

        :global([data-theme="dark"]) .kbd-shortcut {
          background: #1e293b;
          border-color: #374151;
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .section-label {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .quick-card {
          background: #1e293b;
          border-color: #374151;
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .quick-card:hover {
          background: #334155;
          border-color: #6366f1;
        }

        :global([data-theme="dark"]) .result-row:hover,
        :global([data-theme="dark"]) .result-row.selected {
          background: #1e293b;
        }

        :global([data-theme="dark"]) .result-icon {
          background: #111827;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .result-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .result-badge {
          background: #1e293b;
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .result-sub {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}
