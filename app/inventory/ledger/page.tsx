// app/inventory/ledger/page.js - Stock Movement Audit Ledger
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";

export default function StockLedgerPage() {
  const [storeState, setStoreState] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [manualAdjModalOpen, setManualAdjModalOpen] = useState(false);
  const [adjProductId, setAdjProductId] = useState("");
  const [adjDelta, setAdjDelta] = useState(0);
  const [adjType, setAdjType] = useState("DAMAGE"); // DAMAGE, LOSS, THEFT, EXPIRED, MANUAL_ADJUSTMENT
  const [adjReason, setAdjReason] = useState("");

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const movements = storeState.stockMovements || [];
  const products = storeState.products || [];

  // Filter movements
  const q = searchQuery.toLowerCase().trim();
  const filteredMovements = movements.filter((m) => {
    const matchesType = typeFilter === "ALL" || m.type === typeFilter;
    const matchesSearch =
      !q ||
      m.productName.toLowerCase().includes(q) ||
      m.sku.toLowerCase().includes(q) ||
      (m.reference && m.reference.toLowerCase().includes(q)) ||
      (m.staffName && m.staffName.toLowerCase().includes(q)) ||
      (m.reason && m.reason.toLowerCase().includes(q));
    return matchesType && matchesSearch;
  });

  // Calculate stats
  const totalStockIn = movements
    .filter((m) => m.quantityDelta > 0)
    .reduce((acc, m) => acc + m.quantityDelta, 0);

  const totalStockOut = movements
    .filter((m) => m.quantityDelta < 0)
    .reduce((acc, m) => acc + Math.abs(m.quantityDelta), 0);

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      "Timestamp",
      "Product Name",
      "SKU",
      "Movement Type",
      "Quantity Delta",
      "Previous Stock",
      "New Stock",
      "Reference",
      "Reason",
      "Staff Member",
    ];

    const rows = movements.map((m) => [
      `"${new Date(m.date).toLocaleString("en-IN")}"`,
      `"${m.productName}"`,
      `"${m.sku}"`,
      m.type,
      m.quantityDelta,
      m.previousStock,
      m.newStock,
      `"${m.reference || ""}"`,
      `"${m.reason || ""}"`,
      `"${m.staffName || ""}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `shopsavy_stock_ledger_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleManualAdjustment = (e) => {
    e.preventDefault();
    if (!adjProductId || adjDelta === 0) return;

    const prod = products.find((p) => p.id === adjProductId);
    if (!prod) return;

    const prevStock = prod.stock;
    const newStock = Math.max(0, prevStock + Number(adjDelta));

    store.updateProduct(prod.id, {
      stock: newStock,
      stockAdjustmentReason: `${adjType}: ${adjReason}`,
    });

    setManualAdjModalOpen(false);
    setAdjProductId("");
    setAdjDelta(0);
    setAdjReason("");
  };

  const movementTypeColors = {
    SALE: "badge-paid",
    SALE_RETURN: "badge-in-stock",
    PURCHASE: "badge-in-stock",
    PURCHASE_RETURN: "badge-out-of-stock",
    DAMAGE: "badge-out-of-stock",
    LOSS: "badge-out-of-stock",
    THEFT: "badge-out-of-stock",
    EXPIRED: "badge-low-stock",
    STOCK_COUNT: "badge-ordered",
    MANUAL_ADJUSTMENT: "badge-draft",
    TRANSFER_IN: "badge-in-stock",
    TRANSFER_OUT: "badge-low-stock",
  };

  return (
    <div className="ledger-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Stock Movement Audit Ledger</h1>
          <p className="page-subtitle">
            Immutable log of all inventory changes: Sales, Purchases, Returns, Damages, and Stock Counts
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button className="btn-secondary" onClick={handleExportCSV}>
            <Icons.Download size={16} /> Export Ledger CSV
          </button>
          <button className="btn-primary" onClick={() => setManualAdjModalOpen(true)}>
            <Icons.Plus size={16} /> Record Stock Adjustment
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="ledger-stats-grid">
        <div className="retail-card stat-box">
          <span className="stat-label">Total Stock Received (Inflow)</span>
          <span className="stat-value text-success">+{totalStockIn.toLocaleString("en-IN")} units</span>
          <span className="stat-sub">From Purchases & Returns</span>
        </div>
        <div className="retail-card stat-box">
          <span className="stat-label">Total Stock Dispatched (Outflow)</span>
          <span className="stat-value text-rose">-{totalStockOut.toLocaleString("en-IN")} units</span>
          <span className="stat-sub">From POS Sales, Damages & Theft</span>
        </div>
        <div className="retail-card stat-box">
          <span className="stat-label">Total Recorded Audit Events</span>
          <span className="stat-value">{movements.length} records</span>
          <span className="stat-sub">All stores combined</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="retail-card filter-bar" style={{ marginTop: "16px" }}>
        <div className="filter-row">
          <div className="search-box">
            <Icons.Search size={16} color="#64748B" />
            <input
              type="text"
              placeholder="Search product, SKU, invoice #, PO #, staff member..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <Dropdown
            label="Movement Type"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: "ALL", label: `All Movement Types (${movements.length})`, icon: "📋" },
              { value: "SALE", label: "SALE (POS Checkout Outflow)", icon: "🛒", badge: "Outflow", badgeColor: "#ef4444" },
              { value: "PURCHASE", label: "PURCHASE (PO Inflow)", icon: "📦", badge: "Inflow", badgeColor: "#10b981" },
              { value: "SALE_RETURN", label: "SALE_RETURN (Customer Return)", icon: "🔄", badge: "Inflow", badgeColor: "#10b981" },
              { value: "DAMAGE", label: "DAMAGE (Broken / Defective)", icon: "⚠️", badge: "Write-off", badgeColor: "#f59e0b" },
              { value: "LOSS", label: "LOSS (Missing / Unaccounted)", icon: "❓" },
              { value: "EXPIRED", label: "EXPIRED (Expired Batches)", icon: "⏳" },
              { value: "STOCK_COUNT", label: "STOCK_COUNT (Physical Audit)", icon: "🔍" },
              { value: "MANUAL_ADJUSTMENT", label: "MANUAL_ADJUSTMENT", icon: "✏️" },
              { value: "TRANSFER_IN", label: "TRANSFER_IN (Branch Receive)", icon: "📥" },
              { value: "TRANSFER_OUT", label: "TRANSFER_OUT (Branch Dispatch)", icon: "📤" },
            ]}
            placeholder="All Movement Types"
            minWidth="240px"
          />
        </div>
      </div>

      {/* Audit Table */}
      <div className="retail-table-wrapper" style={{ marginTop: "16px" }}>
        <table className="retail-table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Product</th>
              <th>SKU</th>
              <th>Movement Type</th>
              <th style={{ textAlign: "center" }}>Delta Qty</th>
              <th>Prev Stock</th>
              <th>New Stock</th>
              <th>Reference</th>
              <th>Reason / Notes</th>
              <th>Staff</th>
            </tr>
          </thead>
          <tbody>
            {filteredMovements.length === 0 ? (
              <tr>
                <td colSpan={10} style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
                  No stock movements match your filter.
                </td>
              </tr>
            ) : (
              filteredMovements.map((m) => (
                <tr key={m.id}>
                  <td style={{ whiteSpace: "nowrap" }}>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-main)" }}>
                      {new Date(m.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                      {new Date(m.date).toLocaleTimeString("en-IN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </td>
                  <td>
                    <strong>{m.productName}</strong>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", fontFamily: "monospace", color: "var(--text-muted)" }}>
                      {m.sku}
                    </span>
                  </td>
                  <td>
                    <span className={`badge-pill ${movementTypeColors[m.type] || "badge-draft"}`}>
                      {m.type}
                    </span>
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <strong
                      style={{
                        fontSize: "14px",
                        color: m.quantityDelta > 0 ? "#10B981" : "#EF4444",
                      }}
                    >
                      {m.quantityDelta > 0 ? `+${m.quantityDelta}` : m.quantityDelta}
                    </strong>
                  </td>
                  <td>{m.previousStock}</td>
                  <td>
                    <strong>{m.newStock}</strong>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#818CF8" }}>
                      {m.reference || "—"}
                    </span>
                  </td>
                  <td style={{ maxWidth: "200px" }}>
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{m.reason || "—"}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", color: "var(--text-body)" }}>{m.staffName || "Staff"}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Manual Stock Adjustment Modal */}
      {manualAdjModalOpen && (
        <div className="modal-overlay" onClick={() => setManualAdjModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleManualAdjustment}>
              <div className="modal-header">
                <h3 className="modal-title">Record Stock Adjustment</h3>
                <button type="button" className="modal-close" onClick={() => setManualAdjModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <label className="form-label">Select Product *</label>
                  <select
                    required
                    value={adjProductId}
                    onChange={(e) => setAdjProductId(e.target.value)}
                    className="form-select"
                  >
                    <option value="">Choose product to adjust...</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (Current Stock: {p.stock} {p.unit})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Adjustment Reason / Type</label>
                  <select
                    value={adjType}
                    onChange={(e) => setAdjType(e.target.value)}
                    className="form-select"
                  >
                    <option value="DAMAGE">DAMAGE (Broken / Defective items)</option>
                    <option value="LOSS">LOSS (Missing / Theft)</option>
                    <option value="EXPIRED">EXPIRED (Past expiry date)</option>
                    <option value="MANUAL_ADJUSTMENT">MANUAL CORRECTION</option>
                  </select>
                </div>

                <div>
                  <label className="form-label">Quantity Delta (+/- units) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. -3 or +10"
                    value={adjDelta}
                    onChange={(e) => setAdjDelta(Number(e.target.value))}
                    className="form-input"
                  />
                  <span style={{ fontSize: "11px", color: "#64748b" }}>
                    Use negative numbers (-3) for damages/loss and positive (+5) for found stock.
                  </span>
                </div>

                <div>
                  <label className="form-label">Incident Notes / Explanation</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Bottles broken during shelf restocking"
                    value={adjReason}
                    onChange={(e) => setAdjReason(e.target.value)}
                    className="form-textarea"
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Save Stock Adjustment & Write Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .ledger-page {
          display: flex;
          flex-direction: column;
        }

        .ledger-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .stat-value {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .stat-sub {
          font-size: 11px;
          color: #94a3b8;
        }

        .text-success { color: #10b981; }
        .text-rose { color: #ef4444; }

        .filter-bar {
          padding: 14px 18px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 7px 12px;
          border-radius: 8px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          white-space: nowrap;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
