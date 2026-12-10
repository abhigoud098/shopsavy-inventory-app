// app/purchasing/orders/page.js - Purchase Orders & Stock Receiving
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function PurchaseOrdersPage() {
  const [storeState, setStoreState] = useState(null);
  const [createPOModalOpen, setCreatePOModalOpen] = useState(false);
  const [receivingModalPO, setReceivingModalPO] = useState(null);
  const [receivedQtys, setReceivedQtys] = useState({});

  // New PO State
  const [selectedSupplierId, setSelectedSupplierId] = useState("");
  const [expectedDate, setExpectedDate] = useState("");
  const [poNotes, setPoNotes] = useState("");
  const [poItems, setPoItems] = useState([
    { productId: "", quantity: 20, costPrice: 0 },
  ]);

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const purchaseOrders = storeState.purchaseOrders || [];
  const suppliers = storeState.suppliers || [];
  const products = storeState.products || [];

  // Add line item in new PO
  const addLineItem = () => {
    setPoItems([...poItems, { productId: "", quantity: 20, costPrice: 0 }]);
  };

  const updateLineItem = (idx, field, val) => {
    const updated = [...poItems];
    if (field === "productId") {
      const prod = products.find((p) => p.id === val);
      updated[idx] = {
        ...updated[idx],
        productId: val,
        costPrice: prod ? prod.purchasePrice : 0,
      };
    } else {
      updated[idx] = { ...updated[idx], [field]: val };
    }
    setPoItems(updated);
  };

  const removeLineItem = (idx) => {
    setPoItems(poItems.filter((_, i) => i !== idx));
  };

  // Quick 1-Click Auto PO for Low Stock Items
  const handleAutoLowStockPO = () => {
    const lowItems = products.filter((p) => p.stock <= (p.minStock || 10));
    if (lowItems.length === 0) {
      alert("All products are well stocked! No low stock items found.");
      return;
    }

    const defaultSup = suppliers[0];
    const generatedItems = lowItems.map((p) => ({
      productId: p.id,
      productName: p.name,
      quantity: p.reorderQuantity || 30,
      receivedQuantity: 0,
      costPrice: p.purchasePrice,
      total: (p.reorderQuantity || 30) * p.purchasePrice,
    }));

    const subtotal = generatedItems.reduce((acc, i) => acc + i.total, 0);

    store.createPurchaseOrder({
      supplierId: defaultSup?.id || "sup_sharma",
      supplierName: defaultSup?.name || "Sharma Distributors",
      expectedDate: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
      items: generatedItems,
      subtotal,
      tax: Math.round(subtotal * 0.05),
      grandTotal: subtotal + Math.round(subtotal * 0.05),
      notes: "Auto-generated restock order for low inventory items",
    });

    alert("Auto Purchase Order created for all low stock items!");
  };

  const handleCreatePO = (e) => {
    e.preventDefault();
    const sup = suppliers.find((s) => s.id === selectedSupplierId);
    if (!sup) {
      alert("Please select a supplier");
      return;
    }

    const validItems = poItems
      .filter((i) => i.productId)
      .map((i) => {
        const prod = products.find((p) => p.id === i.productId);
        const qty = Number(i.quantity) || 1;
        const cost = Number(i.costPrice) || 0;
        return {
          productId: i.productId,
          productName: prod ? prod.name : "Product",
          quantity: qty,
          receivedQuantity: 0,
          costPrice: cost,
          total: qty * cost,
        };
      });

    if (validItems.length === 0) {
      alert("Please add at least one product to the purchase order.");
      return;
    }

    const subtotal = validItems.reduce((acc, i) => acc + i.total, 0);

    store.createPurchaseOrder({
      supplierId: sup.id,
      supplierName: sup.name,
      expectedDate: expectedDate || new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
      items: validItems,
      subtotal,
      tax: Math.round(subtotal * 0.05),
      grandTotal: subtotal + Math.round(subtotal * 0.05),
      notes: poNotes,
    });

    setCreatePOModalOpen(false);
    setSelectedSupplierId("");
    setPoItems([{ productId: "", quantity: 20, costPrice: 0 }]);
    setPoNotes("");
  };

  const openReceivingModal = (po) => {
    setReceivingModalPO(po);
    const initialRec = {};
    (po.items || []).forEach((item) => {
      initialRec[item.productId] = item.quantity; // Default to full count
    });
    setReceivedQtys(initialRec);
  };

  const handleConfirmReceiving = () => {
    if (!receivingModalPO) return;

    const receivedItems = (receivingModalPO.items || []).map((item) => ({
      ...item,
      receivedQuantity: Number(receivedQtys[item.productId]) || 0,
    }));

    store.receivePurchaseOrder(receivingModalPO.id, receivedItems);
    setReceivingModalPO(null);
    alert(`Purchase Order #${receivingModalPO.poNumber} received! Stock incremented and supplier balance updated.`);
  };

  return (
    <div className="orders-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Purchase Orders & Stock Receiving</h1>
          <p className="page-subtitle">
            Procure inventory from suppliers, track deliveries, inspect shipments, and increment stock atomically
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button className="btn-secondary" onClick={handleAutoLowStockPO}>
            <Icons.Sparkles size={16} /> Auto-Generate Low Stock PO
          </button>
          <button className="btn-primary" onClick={() => setCreatePOModalOpen(true)}>
            <Icons.Plus size={16} /> Create Purchase Order
          </button>
        </div>
      </div>

      {/* PO List */}
      <div className="po-list-grid">
        {purchaseOrders.map((po) => {
          const isReceived = po.status === "RECEIVED";
          return (
            <div key={po.id} className="retail-card po-card">
              <div className="po-top">
                <div>
                  <div className="po-num-row">
                    <span className="po-num">{po.poNumber}</span>
                    <span
                      className={`badge-pill ${
                        isReceived
                          ? "badge-completed"
                          : po.status === "ORDERED"
                          ? "badge-ordered"
                          : "badge-draft"
                      }`}
                    >
                      ● {po.status}
                    </span>
                  </div>
                  <span className="po-sup-name">Supplier: <strong>{po.supplierName}</strong></span>
                </div>
                <div className="po-amt">
                  <span className="amt-lbl">Total Value</span>
                  <span className="amt-val">{currency}{po.grandTotal?.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Items Summary */}
              <div className="po-items-box">
                <table className="po-items-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th style={{ textAlign: "center" }}>Ordered</th>
                      <th style={{ textAlign: "center" }}>Received</th>
                      <th style={{ textAlign: "right" }}>Cost</th>
                      <th style={{ textAlign: "right" }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {po.items?.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.productName}</td>
                        <td style={{ textAlign: "center" }}>{item.quantity}</td>
                        <td style={{ textAlign: "center" }}>
                          <strong style={{ color: isReceived ? "#10B981" : "#64748B" }}>
                            {item.receivedQuantity ?? (isReceived ? item.quantity : 0)}
                          </strong>
                        </td>
                        <td style={{ textAlign: "right" }}>{currency}{item.costPrice}</td>
                        <td style={{ textAlign: "right" }}>{currency}{item.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="po-footer">
                <div className="po-meta">
                  <span>Ordered: {po.orderDate}</span>
                  <span>Expected: {po.expectedDate}</span>
                  {po.notes && <span className="po-note">Note: {po.notes}</span>}
                </div>

                {!isReceived ? (
                  <button
                    className="btn-success"
                    style={{ fontSize: "12px", padding: "6px 14px" }}
                    onClick={() => openReceivingModal(po)}
                  >
                    <Icons.CheckCircle size={14} /> Receive & Add to Stock
                  </button>
                ) : (
                  <span className="received-badge">✓ Stock Received into Inventory</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Purchase Order Modal */}
      {createPOModalOpen && (
        <div className="modal-overlay" onClick={() => setCreatePOModalOpen(false)}>
          <div className="modal-box-large" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleCreatePO}>
              <div className="modal-header">
                <h3 className="modal-title">Create New Purchase Order</h3>
                <button type="button" className="modal-close" onClick={() => setCreatePOModalOpen(false)}>✕</button>
              </div>

              <div className="modal-scroll-body">
                <div className="form-grid-2">
                  <div>
                    <label className="form-label">Select Supplier / Vendor *</label>
                    <select
                      required
                      value={selectedSupplierId}
                      onChange={(e) => setSelectedSupplierId(e.target.value)}
                      className="form-select"
                    >
                      <option value="">Choose Supplier...</option>
                      {suppliers.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} ({s.paymentTerms})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="form-label">Expected Delivery Date</label>
                    <input
                      type="date"
                      value={expectedDate}
                      onChange={(e) => setExpectedDate(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>

                {/* Items Lines */}
                <div style={{ marginTop: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                    <span className="form-label" style={{ margin: 0 }}>Order Line Items</span>
                    <button type="button" className="btn-secondary" style={{ fontSize: "11px", padding: "4px 8px" }} onClick={addLineItem}>
                      + Add Item Row
                    </button>
                  </div>

                  <table className="po-builder-table">
                    <thead>
                      <tr>
                        <th style={{ width: "50%" }}>Product</th>
                        <th style={{ width: "20%" }}>Quantity</th>
                        <th style={{ width: "20%" }}>Unit Cost (₹)</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {poItems.map((item, idx) => (
                        <tr key={idx}>
                          <td>
                            <select
                              required
                              value={item.productId}
                              onChange={(e) => updateLineItem(idx, "productId", e.target.value)}
                              className="form-select"
                              style={{ padding: "6px" }}
                            >
                              <option value="">Select product to order...</option>
                              {products.map((p) => (
                                <option key={p.id} value={p.id}>
                                  {p.name} (Stock: {p.stock})
                                </option>
                              ))}
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              min={1}
                              required
                              value={item.quantity}
                              onChange={(e) => updateLineItem(idx, "quantity", Number(e.target.value))}
                              className="form-input"
                              style={{ padding: "6px" }}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              step="any"
                              value={item.costPrice}
                              onChange={(e) => updateLineItem(idx, "costPrice", Number(e.target.value))}
                              className="form-input"
                              style={{ padding: "6px" }}
                            />
                          </td>
                          <td>
                            {poItems.length > 1 && (
                              <button
                                type="button"
                                className="btn-del-var"
                                onClick={() => removeLineItem(idx)}
                              >
                                ✕
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ marginTop: "16px" }}>
                  <label className="form-label">Order Notes / Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Please deliver by morning 10 AM"
                    value={poNotes}
                    onChange={(e) => setPoNotes(e.target.value)}
                    className="form-textarea"
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setCreatePOModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save & Dispatch PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock Receiving Inspection Modal */}
      {receivingModalPO && (
        <div className="modal-overlay" onClick={() => setReceivingModalPO(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Inspect & Receive PO #{receivingModalPO.poNumber}</h3>
              <button className="modal-close" onClick={() => setReceivingModalPO(null)}>✕</button>
            </div>
            <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ background: "var(--bg-muted)", padding: "10px 12px", borderRadius: "6px", fontSize: "12px", border: "1px solid var(--border-subtle)" }}>
                <div><strong>Supplier:</strong> {receivingModalPO.supplierName}</div>
                <div style={{ color: "var(--text-muted)", marginTop: "2px" }}>Verify delivered counts below before updating inventory stock balances.</div>
              </div>

              <table className="retail-table" style={{ fontSize: "12px" }}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th style={{ textAlign: "center" }}>Ordered</th>
                    <th style={{ textAlign: "center" }}>Actual Received</th>
                  </tr>
                </thead>
                <tbody>
                  {receivingModalPO.items?.map((item) => (
                    <tr key={item.productId}>
                      <td><strong>{item.productName}</strong></td>
                      <td style={{ textAlign: "center" }}>{item.quantity}</td>
                      <td style={{ textAlign: "center" }}>
                        <input
                          type="number"
                          min={0}
                          value={receivedQtys[item.productId] ?? item.quantity}
                          onChange={(e) =>
                            setReceivedQtys({
                              ...receivedQtys,
                              [item.productId]: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="count-input-sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <button className="btn-success" onClick={handleConfirmReceiving} style={{ justifyContent: "center", padding: "10px" }}>
                <Icons.CheckCircle size={16} /> Confirm Receipt & Update Inventory
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .orders-page {
          display: flex;
          flex-direction: column;
        }

        .po-list-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .po-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .po-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .po-num-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .po-num {
          font-size: 16px;
          font-weight: 800;
          color: #4f46e5;
        }

        .po-sup-name {
          font-size: 13px;
          color: #334155;
          margin-top: 2px;
          display: block;
        }

        .po-amt {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .amt-lbl {
          font-size: 10px;
          color: #64748b;
          font-weight: 600;
        }

        .amt-val {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .po-items-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 12px;
        }

        .po-items-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }

        .po-items-table th {
          text-align: left;
          color: #64748b;
          font-weight: 600;
          padding: 4px;
          border-bottom: 1px solid #e2e8f0;
        }

        .po-items-table td {
          padding: 6px 4px;
        }

        .po-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #e2e8f0;
          padding-top: 10px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .po-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 12px;
          color: #64748b;
        }

        .po-note {
          color: #4f46e5;
          font-style: italic;
        }

        .received-badge {
          font-size: 12px;
          font-weight: 700;
          color: #059669;
          background: #ecfdf5;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .po-builder-table {
          width: 100%;
          border-collapse: collapse;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }

        .po-builder-table th {
          text-align: left;
          padding: 8px;
          font-size: 11px;
          color: #64748b;
          font-weight: 700;
          border-bottom: 1px solid #e2e8f0;
        }

        .po-builder-table td {
          padding: 6px 8px;
        }

        .count-input-sm {
          width: 70px;
          text-align: center;
          border: 2px solid #cbd5e1;
          border-radius: 6px;
          padding: 4px;
          font-size: 13px;
          font-weight: 700;
        }

        .btn-del-var {
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          font-weight: bold;
        }

        /* Large Modal */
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

        .modal-box-large {
          background: #ffffff;
          border-radius: 12px;
          max-width: 680px;
          width: 100%;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          overflow: hidden;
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
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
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

        .modal-scroll-body {
          padding: 20px;
          overflow-y: auto;
          flex: 1;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          padding: 12px 18px;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }

        /* Dark Mode Overrides */
        :global([data-theme="dark"]) .po-card {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .po-items-box,
        :global([data-theme="dark"]) .po-builder-table {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .po-items-table th,
        :global([data-theme="dark"]) .po-builder-table th {
          color: #94a3b8 !important;
          border-bottom-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .po-items-table td,
        :global([data-theme="dark"]) .po-builder-table td {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .amt-lbl {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .amt-val {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .po-num {
          color: #818cf8 !important;
        }

        :global([data-theme="dark"]) .po-sup-name {
          color: #cbd5e1 !important;
        }

        :global([data-theme="dark"]) .po-footer {
          border-top-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-box,
        :global([data-theme="dark"]) .modal-box-large {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        :global([data-theme="dark"]) .modal-header,
        :global([data-theme="dark"]) .modal-footer {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }
      `}</style>
    </div>
  );
}
