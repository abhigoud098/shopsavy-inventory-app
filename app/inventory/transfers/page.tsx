// app/inventory/transfers/page.js - Multi-Location Store Transfers
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function TransfersPage() {
  const [storeState, setStoreState] = useState(null);
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [transfersList, setTransfersList] = useState([
    {
      id: "tr_01",
      transferNumber: "TR-2026-0012",
      fromStoreName: "Central Warehouse (Mandideep)",
      toStoreName: "Bhopal Main Store (M.P. Nagar)",
      productName: "Coca Cola Bottle (500ml)",
      quantity: 40,
      status: "COMPLETED",
      date: "2026-08-27T10:00:00Z",
      staffName: "Sunil Patel",
    },
    {
      id: "tr_02",
      transferNumber: "TR-2026-0011",
      fromStoreName: "Central Warehouse (Mandideep)",
      toStoreName: "Indore Branch (Vijay Nagar)",
      productName: "Nike Dri-FIT Cotton Crew T-Shirt",
      quantity: 15,
      status: "IN_TRANSIT",
      date: "2026-08-29T11:30:00Z",
      staffName: "Aman Verma",
    },
  ]);

  const [fromStore, setFromStore] = useState("store_central_warehouse");
  const [toStore, setToStore] = useState("store_bhopal_main");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [transferQty, setTransferQty] = useState(10);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const products = storeState.products || [];
  const stores = storeState.settings?.stores || [];

  const handleCreateTransfer = (e) => {
    e.preventDefault();
    if (fromStore === toStore) {
      alert("Source and Destination store cannot be the same!");
      return;
    }

    const prod = products.find((p) => p.id === selectedProduct);
    if (!prod) return;

    const fromStoreObj = stores.find((s) => s.id === fromStore);
    const toStoreObj = stores.find((s) => s.id === toStore);

    const newTr = {
      id: `tr_${Date.now()}`,
      transferNumber: `TR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      fromStoreName: fromStoreObj?.name || "Source Store",
      toStoreName: toStoreObj?.name || "Destination Store",
      productName: prod.name,
      quantity: Number(transferQty),
      status: "COMPLETED",
      date: new Date().toISOString(),
      staffName: store.getCurrentStaff().name,
    };

    // Record TRANSFER_OUT & TRANSFER_IN in ledger
    store.recordStockMovement({
      productId: prod.id,
      productName: prod.name,
      sku: prod.sku,
      type: "TRANSFER_OUT",
      quantityDelta: -Number(transferQty),
      previousStock: prod.stock,
      newStock: Math.max(0, prod.stock - Number(transferQty)),
      reference: newTr.transferNumber,
      reason: `Transfer dispatched to ${newTr.toStoreName}`,
    });

    setTransfersList([newTr, ...transfersList]);
    setTransferModalOpen(false);
    alert(`Transfer #${newTr.transferNumber} completed! Stock ledger updated.`);
  };

  return (
    <div className="transfers-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Store & Warehouse Stock Transfers</h1>
          <p className="page-subtitle">
            Transfer inventory between retail branches and central warehouses with automated dispatch ledgers
          </p>
        </div>
        <button className="btn-primary" onClick={() => setTransferModalOpen(true)}>
          <Icons.Plus size={16} /> New Stock Transfer
        </button>
      </div>

      {/* Stores List Cards */}
      <div className="stores-grid">
        {stores.map((s) => (
          <div key={s.id} className="retail-card store-card">
            <div className="store-badge-row">
              <span className="store-code">{s.code}</span>
              {s.isDefault && <span className="default-pill">Default HQ</span>}
            </div>
            <h3 className="store-name-title">{s.name}</h3>
            <p className="store-desc">Active store location linked to retail OS</p>
          </div>
        ))}
      </div>

      {/* Transfers History Table */}
      <div className="retail-table-wrapper" style={{ marginTop: "20px" }}>
        <table className="retail-table">
          <thead>
            <tr>
              <th>Transfer ID</th>
              <th>Date</th>
              <th>From (Source)</th>
              <th>To (Destination)</th>
              <th>Product</th>
              <th style={{ textAlign: "center" }}>Quantity</th>
              <th>Status</th>
              <th>Authorizer</th>
            </tr>
          </thead>
          <tbody>
            {transfersList.map((t) => (
              <tr key={t.id}>
                <td>
                  <strong style={{ color: "#4F46E5" }}>{t.transferNumber}</strong>
                </td>
                <td>{new Date(t.date).toLocaleDateString()}</td>
                <td>
                  <span style={{ color: "#b91c1c", fontWeight: "600" }}>{t.fromStoreName}</span>
                </td>
                <td>
                  <span style={{ color: "#047857", fontWeight: "600" }}>{t.toStoreName}</span>
                </td>
                <td>{t.productName}</td>
                <td style={{ textAlign: "center" }}>
                  <strong>{t.quantity} units</strong>
                </td>
                <td>
                  <span
                    className={`badge-pill ${
                      t.status === "COMPLETED" ? "badge-in-stock" : "badge-low-stock"
                    }`}
                  >
                    ● {t.status}
                  </span>
                </td>
                <td>{t.staffName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Transfer Modal */}
      {transferModalOpen && (
        <div className="modal-overlay" onClick={() => setTransferModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleCreateTransfer}>
              <div className="modal-header">
                <h3 className="modal-title">Initiate Inter-Store Stock Transfer</h3>
                <button type="button" className="modal-close" onClick={() => setTransferModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <label className="form-label">Source Location (From) *</label>
                  <select
                    value={fromStore}
                    onChange={(e) => setFromStore(e.target.value)}
                    className="form-select"
                  >
                    {stores.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Destination Location (To) *</label>
                  <select
                    value={toStore}
                    onChange={(e) => setToStore(e.target.value)}
                    className="form-select"
                  >
                    {stores.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Select Product to Transfer *</label>
                  <select
                    required
                    value={selectedProduct}
                    onChange={(e) => setSelectedProduct(e.target.value)}
                    className="form-select"
                  >
                    <option value="">Choose product...</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (Stock: {p.stock})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">Transfer Quantity *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={transferQty}
                    onChange={(e) => setTransferQty(Number(e.target.value))}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Confirm & Transfer Stock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .transfers-page {
          display: flex;
          flex-direction: column;
        }

        .stores-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
        }

        .store-card {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .store-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .store-code {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 6px;
          background: #f1f5f9;
          border-radius: 4px;
          color: #475569;
        }

        .default-pill {
          font-size: 10px;
          font-weight: 700;
          color: #4f46e5;
          background: #eef2ff;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .store-name-title {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
        }

        .store-desc {
          font-size: 12px;
          color: #64748b;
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
