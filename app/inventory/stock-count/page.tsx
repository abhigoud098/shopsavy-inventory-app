// app/inventory/stock-count/page.js - Physical Stock Count & Reconciliation
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function StockCountPage() {
  const [storeState, setStoreState] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [counts, setCounts] = useState({});
  const [reasons, setReasons] = useState({});
  const [notes, setNotes] = useState("");
  const [successNotice, setSuccessNotice] = useState(false);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());

    // Initialize counts with system quantities
    const initialCounts = {};
    const initialReasons = {};
    store.getState().products.forEach((p) => {
      initialCounts[p.id] = p.stock;
      initialReasons[p.id] = "Counting correction";
    });
    setCounts(initialCounts);
    setReasons(initialReasons);

    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const products = storeState.products || [];
  const categories = storeState.categories || [];

  const filteredProducts =
    selectedCategory === "ALL"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleCountChange = (productId, val) => {
    setCounts({ ...counts, [productId]: Math.max(0, Number(val) || 0) });
  };

  const handleReasonChange = (productId, reason) => {
    setReasons({ ...reasons, [productId]: reason });
  };

  // Discrepancy calculations
  let totalDiscrepantItems = 0;
  let totalVarianceValue = 0;

  filteredProducts.forEach((p) => {
    const counted = counts[p.id] !== undefined ? counts[p.id] : p.stock;
    const diff = counted - p.stock;
    if (diff !== 0) {
      totalDiscrepantItems++;
      totalVarianceValue += diff * (p.purchasePrice || p.sellingPrice);
    }
  });

  const handleApplyAdjustments = () => {
    const adjustments = [];
    filteredProducts.forEach((p) => {
      const physicalCount = counts[p.id] !== undefined ? counts[p.id] : p.stock;
      const difference = physicalCount - p.stock;
      if (difference !== 0) {
        adjustments.push({
          productId: p.id,
          systemCount: p.stock,
          physicalCount,
          difference,
          reason: reasons[p.id] || "Counting correction",
        });
      }
    });

    if (adjustments.length === 0) {
      alert("No discrepancies detected. All physical counts match system records!");
      return;
    }

    if (
      confirm(
        `Apply stock adjustments for ${adjustments.length} products? This will update inventory balances and record audit ledger entries.`
      )
    ) {
      store.applyStockCountAdjustment({
        counts: adjustments,
        notes: notes || "Routine stock count",
      });

      setSuccessNotice(true);
      setTimeout(() => setSuccessNotice(false), 4000);
    }
  };

  return (
    <div className="stock-count-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Physical Stock Count & Reconciliation</h1>
          <p className="page-subtitle">
            Audit store inventory, record discrepancies with reasons, and reconcile ledger balances
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            className="btn-primary"
            onClick={handleApplyAdjustments}
            disabled={totalDiscrepantItems === 0}
          >
            <Icons.CheckCircle size={16} /> Apply Adjustments ({totalDiscrepantItems} items)
          </button>
        </div>
      </div>

      {successNotice && (
        <div className="success-banner">
          <Icons.CheckCircle size={20} color="#10B981" />
          <span>
            Physical stock count applied successfully! Stock balances updated and ledger audit records created.
          </span>
        </div>
      )}

      {/* Overview Metric Bar */}
      <div className="count-stats-grid">
        <div className="retail-card count-stat">
          <span className="stat-label">Products in Session</span>
          <span className="stat-val">{filteredProducts.length} items</span>
        </div>
        <div className="retail-card count-stat">
          <span className="stat-label">Items with Variance</span>
          <span className={`stat-val ${totalDiscrepantItems > 0 ? "text-amber" : "text-success"}`}>
            {totalDiscrepantItems} discrepancies
          </span>
        </div>
        <div className="retail-card count-stat">
          <span className="stat-label">Estimated Variance Valuation</span>
          <span className={`stat-val ${totalVarianceValue < 0 ? "text-rose" : "text-success"}`}>
            {totalVarianceValue < 0 ? "-" : "+"}{currency}{Math.abs(totalVarianceValue).toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="category-bar">
        <button
          className={`tab-btn ${selectedCategory === "ALL" ? "tab-active" : ""}`}
          onClick={() => setSelectedCategory("ALL")}
        >
          All Items ({products.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={`tab-btn ${selectedCategory === c.id ? "tab-active" : ""}`}
            onClick={() => setSelectedCategory(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Stock Count Form Table */}
      <div className="retail-table-wrapper" style={{ marginTop: "16px" }}>
        <table className="retail-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>SKU / Barcode</th>
              <th style={{ textAlign: "center" }}>System Count</th>
              <th style={{ textAlign: "center", width: "130px" }}>Physical Counted</th>
              <th style={{ textAlign: "center" }}>Difference</th>
              <th>Discrepancy Reason</th>
              <th style={{ textAlign: "right" }}>Cost Impact</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => {
              const counted = counts[p.id] !== undefined ? counts[p.id] : p.stock;
              const diff = counted - p.stock;
              const costImpact = diff * (p.purchasePrice || p.sellingPrice);
              const isDiff = diff !== 0;

              return (
                <tr key={p.id} className={isDiff ? "row-discrepant" : ""}>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>
                      {p.location || "Shelf"} • {p.unit}
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#475569" }}>
                      {p.sku}
                    </span>
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <span className="system-stock-badge">
                      {p.stock} {p.unit}
                    </span>
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <input
                      type="number"
                      min={0}
                      value={counted}
                      onChange={(e) => handleCountChange(p.id, e.target.value)}
                      className="count-input"
                    />
                  </td>
                  <td style={{ textAlign: "center" }}>
                    <span
                      className={`diff-badge ${
                        diff > 0 ? "diff-pos" : diff < 0 ? "diff-neg" : "diff-zero"
                      }`}
                    >
                      {diff > 0 ? `+${diff}` : diff}
                    </span>
                  </td>
                  <td>
                    {isDiff ? (
                      <select
                        value={reasons[p.id] || "Counting correction"}
                        onChange={(e) => handleReasonChange(p.id, e.target.value)}
                        className="form-select"
                        style={{ fontSize: "12px", padding: "4px 8px" }}
                      >
                        <option value="Damaged">◉ Damaged (Broken/Defective)</option>
                        <option value="Missing">○ Missing (Theft/Loss)</option>
                        <option value="Counting correction">○ Counting Correction</option>
                        <option value="Expired">○ Expired items</option>
                      </select>
                    ) : (
                      <span style={{ fontSize: "12px", color: "#10b981" }}>✓ Matches system</span>
                    )}
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <span
                      style={{
                        fontWeight: "700",
                        color: costImpact < 0 ? "#ef4444" : costImpact > 0 ? "#10b981" : "#64748b",
                      }}
                    >
                      {costImpact === 0
                        ? "₹0"
                        : `${costImpact < 0 ? "-" : "+"}${currency}${Math.abs(costImpact)}`}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Reconciliation Notes & Submission Footer */}
      <div className="retail-card" style={{ marginTop: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <div style={{ flex: 1 }}>
            <label className="form-label">Audit Session Notes</label>
            <input
              type="text"
              placeholder="e.g. End of August physical audit performed by Aman Verma"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-input"
            />
          </div>
          <button
            className="btn-primary"
            onClick={handleApplyAdjustments}
            disabled={totalDiscrepantItems === 0}
            style={{ marginTop: "22px", padding: "10px 20px" }}
          >
            <Icons.CheckCircle size={18} /> Apply {totalDiscrepantItems} Stock Adjustments
          </button>
        </div>
      </div>

      <style jsx>{`
        .stock-count-page {
          display: flex;
          flex-direction: column;
        }

        .success-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #065f46;
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-size: 13px;
          font-weight: 600;
        }

        .count-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 14px;
        }

        .count-stat {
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

        .stat-val {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
        }

        .text-amber { color: #d97706; }
        .text-rose { color: #ef4444; }
        .text-success { color: #10b981; }

        .category-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          overflow-x: auto;
          margin-top: 16px;
          padding-bottom: 4px;
        }

        .tab-btn {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 7px 14px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s;
        }

        .tab-btn:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .tab-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .row-discrepant {
          background: #fffbeb;
        }

        .system-stock-badge {
          background: #f1f5f9;
          padding: 4px 8px;
          border-radius: 4px;
          font-weight: 600;
          color: #334155;
          font-size: 12px;
        }

        .count-input {
          width: 80px;
          text-align: center;
          border: 2px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px;
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
          outline: none;
        }

        .count-input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .diff-badge {
          font-size: 12px;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 4px;
        }

        .diff-pos { background: #d1fae5; color: #047857; }
        .diff-neg { background: #fee2e2; color: #b91c1c; }
        .diff-zero { background: #f1f5f9; color: #64748b; }
      `}</style>
    </div>
  );
}
