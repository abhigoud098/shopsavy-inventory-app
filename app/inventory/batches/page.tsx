// app/inventory/batches/page.js - Batch & Expiry Date Management
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function BatchesPage() {
  const [storeState, setStoreState] = useState(null);
  const [newBatchModalOpen, setNewBatchModalOpen] = useState(false);
  const [batchProduct, setBatchProduct] = useState("");
  const [batchNum, setBatchNum] = useState("");
  const [mfgDate, setMfgDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [batchQty, setBatchQty] = useState(10);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const batches = storeState.batches || [];
  const products = storeState.products || [];

  const today = new Date();

  // Categorize batches
  const expiringSoonBatches = batches.filter((b) => {
    const exp = new Date(b.expiryDate);
    const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 7;
  });

  const expiredBatches = batches.filter((b) => {
    const exp = new Date(b.expiryDate);
    return exp < today;
  });

  const handleWriteOff = (batch) => {
    if (confirm(`Write off ${batch.quantity} units of expired batch ${batch.batchNumber}?`)) {
      store.recordStockMovement({
        productId: batch.productId,
        productName: batch.productName,
        sku: `BATCH-${batch.batchNumber}`,
        type: "EXPIRED",
        quantityDelta: -batch.quantity,
        previousStock: batch.quantity,
        newStock: 0,
        reference: batch.batchNumber,
        reason: `Written off expired batch (Exp: ${batch.expiryDate})`,
      });
      alert(`Batch ${batch.batchNumber} written off and recorded in Stock Ledger.`);
    }
  };

  const handleCreateBatch = (e) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === batchProduct);
    if (!prod) return;

    const newBatch = {
      id: `batch_${Date.now()}`,
      productId: prod.id,
      productName: prod.name,
      batchNumber: batchNum || `BTH-${Date.now().toString().slice(-4)}`,
      mfgDate: mfgDate || new Date().toISOString().split("T")[0],
      expiryDate,
      quantity: Number(batchQty) || 1,
      costPrice: prod.purchasePrice,
      storeId: storeState.settings.activeStoreId,
      status: "GOOD",
    };

    storeState.batches = [newBatch, ...storeState.batches];
    store.saveState();
    setNewBatchModalOpen(false);
  };

  return (
    <div className="batches-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Batch & Expiry Date Tracking</h1>
          <p className="page-subtitle">
            Essential for grocery, dairy, and pharmaceuticals — monitor perishable stock and prevent expired sales
          </p>
        </div>
        <button className="btn-primary" onClick={() => setNewBatchModalOpen(true)}>
          <Icons.Plus size={16} /> Register New Batch
        </button>
      </div>

      {/* Alert Banners for Expiry */}
      {expiringSoonBatches.length > 0 && (
        <div className="expiry-alert-banner">
          <Icons.AlertTriangle size={20} color="#D97706" />
          <div style={{ flex: 1 }}>
            <strong>⚠ {expiringSoonBatches.length} batch(es) expiring within 7 days!</strong>
            <p style={{ fontSize: "12px", margin: "2px 0 0" }}>
              Put near-expiry batches on discount or clearance to minimize spoilage loss.
            </p>
          </div>
        </div>
      )}

      {/* Batches Table */}
      <div className="retail-table-wrapper" style={{ marginTop: "16px" }}>
        <table className="retail-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Batch Number</th>
              <th>MFG Date</th>
              <th>Expiry Date</th>
              <th>Days Left</th>
              <th>Quantity</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((b) => {
              const exp = new Date(b.expiryDate);
              const diffDays = Math.ceil((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              const isExpired = diffDays < 0;
              const isNearExpiry = diffDays >= 0 && diffDays <= 7;

              return (
                <tr key={b.id}>
                  <td>
                    <strong>{b.productName}</strong>
                  </td>
                  <td>
                    <span style={{ fontFamily: "monospace", fontWeight: "700", color: "#4F46E5" }}>
                      {b.batchNumber}
                    </span>
                  </td>
                  <td>{b.mfgDate}</td>
                  <td>
                    <strong>{b.expiryDate}</strong>
                  </td>
                  <td>
                    <span
                      style={{
                        fontWeight: "700",
                        color: isExpired ? "#ef4444" : isNearExpiry ? "#d97706" : "#10b981",
                      }}
                    >
                      {isExpired ? `Expired ${Math.abs(diffDays)}d ago` : `${diffDays} days left`}
                    </span>
                  </td>
                  <td>
                    <strong>{b.quantity}</strong> units
                  </td>
                  <td>
                    <span
                      className={`badge-pill ${
                        isExpired
                          ? "badge-out-of-stock"
                          : isNearExpiry
                          ? "badge-low-stock"
                          : "badge-in-stock"
                      }`}
                    >
                      ● {isExpired ? "EXPIRED" : isNearExpiry ? "EXPIRING SOON" : "FRESH"}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    {isExpired ? (
                      <button className="btn-danger" onClick={() => handleWriteOff(b)}>
                        Write Off Stock
                      </button>
                    ) : (
                      <span style={{ fontSize: "12px", color: "#64748b" }}>Active on shelf</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* New Batch Modal */}
      {newBatchModalOpen && (
        <div className="modal-overlay" onClick={() => setNewBatchModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleCreateBatch}>
              <div className="modal-header">
                <h3 className="modal-title">Register Product Batch</h3>
                <button type="button" className="modal-close" onClick={() => setNewBatchModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <label className="form-label">Select Perishable Product *</label>
                  <select
                    required
                    value={batchProduct}
                    onChange={(e) => setBatchProduct(e.target.value)}
                    className="form-select"
                  >
                    <option value="">Choose product...</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Batch Code / Lot Number</label>
                  <input
                    type="text"
                    placeholder="e.g. AM2408A"
                    value={batchNum}
                    onChange={(e) => setBatchNum(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">MFG Date</label>
                    <input
                      type="date"
                      value={mfgDate}
                      onChange={(e) => setMfgDate(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Expiry Date *</label>
                    <input
                      type="date"
                      required
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label">Batch Quantity</label>
                  <input
                    type="number"
                    min={1}
                    value={batchQty}
                    onChange={(e) => setBatchQty(Number(e.target.value))}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Save Batch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .batches-page {
          display: flex;
          flex-direction: column;
        }

        .expiry-alert-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #fffbeb;
          border: 1px solid #fde68a;
          color: #92400e;
          padding: 14px 18px;
          border-radius: 10px;
          margin-bottom: 16px;
        }

        :global([data-theme="dark"]) .expiry-alert-banner {
          background: #451a03 !important;
          border-color: #78350f !important;
          color: #fef08a !important;
        }

        :global([data-theme="dark"]) .expiry-alert-banner p {
          color: #fde047 !important;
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
          background: var(--bg-card, #ffffff);
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          border: 1px solid var(--border-subtle, #e2e8f0);
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid var(--border-subtle, #e2e8f0);
          background: var(--bg-muted, #f8fafc);
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
        }

        .modal-close {
          background: transparent;
          border: none;
          color: var(--text-muted, #64748b);
          cursor: pointer;
        }

        :global([data-theme="dark"]) .modal-box {
          background: #111827;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .modal-header {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}
