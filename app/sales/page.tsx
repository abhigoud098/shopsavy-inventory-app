// app/sales/page.js - Sales Ledger, Invoices & Returns/Refunds
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";
import ThermalReceiptModal from "@/components/ThermalReceiptModal";

export default function SalesPage() {
  const [storeState, setStoreState] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("ALL");
  const [selectedSaleForReceipt, setSelectedSaleForReceipt] = useState(null);
  const [selectedSaleForReturn, setSelectedSaleForReturn] = useState(null);
  const [returnItems, setReturnItems] = useState([]);
  const [returnReason, setReturnReason] = useState("Defective");
  const [returnToStock, setReturnToStock] = useState(true);
  const [refundNotes, setRefundNotes] = useState("");

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const sales = storeState.sales || [];

  const q = searchQuery.toLowerCase().trim();
  const filteredSales = sales.filter((s) => {
    const matchesSearch =
      !q ||
      s.invoiceNumber.toLowerCase().includes(q) ||
      (s.customerName && s.customerName.toLowerCase().includes(q)) ||
      (s.cashierName && s.cashierName.toLowerCase().includes(q));

    const matchesPay =
      paymentFilter === "ALL" || s.paymentMethod === paymentFilter;

    return matchesSearch && matchesPay;
  });

  const totalRevenue = sales.reduce((acc, s) => acc + (s.grandTotal || 0), 0);

  const openReturnModal = (sale) => {
    setSelectedSaleForReturn(sale);
    const initialReturns = (sale.items || []).map((item) => ({
      productId: item.productId,
      productName: item.productName,
      maxQuantity: item.quantity,
      returnQuantity: item.quantity,
      unitPrice: item.unitPrice,
    }));
    setReturnItems(initialReturns);
  };

  const handleProcessRefund = (e) => {
    e.preventDefault();
    if (!selectedSaleForReturn) return;

    let refundTotal = 0;
    const itemsToProcess = returnItems
      .filter((i) => i.returnQuantity > 0)
      .map((i) => {
        const itemRefund = i.returnQuantity * i.unitPrice;
        refundTotal += itemRefund;
        return {
          productId: i.productId,
          quantity: i.returnQuantity,
          returnToStock,
          refundAmount: itemRefund,
          reason: returnReason,
        };
      });

    if (itemsToProcess.length === 0) {
      alert("No items selected for return.");
      return;
    }

    store.processReturn({
      invoiceNumber: selectedSaleForReturn.invoiceNumber,
      items: itemsToProcess,
      refundTotal,
      refundMethod: selectedSaleForReturn.paymentMethod,
      notes: refundNotes,
    });

    setSelectedSaleForReturn(null);
    alert(`Refund of ${currency}${refundTotal} processed for #${selectedSaleForReturn.invoiceNumber}!`);
  };

  return (
    <div className="sales-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Sales History & Invoices</h1>
          <p className="page-subtitle">
            Search invoices, reprint customer thermal receipts, and process product returns or full refunds
          </p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="sales-stats-grid">
        <div className="retail-card stat-box">
          <span className="stat-label">Total Invoiced Sales</span>
          <span className="stat-val text-indigo">{currency}{totalRevenue.toLocaleString("en-IN")}</span>
        </div>
        <div className="retail-card stat-box">
          <span className="stat-label">Total Completed Orders</span>
          <span className="stat-val">{sales.length} transactions</span>
        </div>
        <div className="retail-card stat-box">
          <span className="stat-label">Avg Transaction Size</span>
          <span className="stat-val">
            {currency}{Math.round(totalRevenue / Math.max(1, sales.length))}
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="retail-card filter-bar" style={{ marginTop: "16px" }}>
        <div className="filter-row">
          <div className="search-box">
            <Icons.Search size={16} color="#64748B" />
            <input
              type="text"
              placeholder="Search invoice number (#INV-1028), customer, or cashier..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <Dropdown
            label="Payment Mode"
            value={paymentFilter}
            onChange={setPaymentFilter}
            options={[
              { value: "ALL", label: "All Payment Methods", icon: "💳" },
              { value: "CASH", label: "Cash Payment", icon: "💵", badge: "Instant" },
              { value: "UPI", label: "UPI (GPay / PhonePe)", icon: "📱", badge: "Zero Fee", badgeColor: "#10b981" },
              { value: "CARD", label: "Debit / Credit Card", icon: "💳" },
              { value: "CREDIT", label: "Customer Udhar (Credit)", icon: "📒", badge: "Ledger", badgeColor: "#f59e0b" },
            ]}
            placeholder="All Payment Methods"
            minWidth="220px"
          />
        </div>
      </div>

      {/* Sales Invoices Table */}
      <div className="retail-table-wrapper" style={{ marginTop: "16px" }}>
        <table className="retail-table">
          <thead>
            <tr>
              <th>Invoice</th>
              <th>Date & Time</th>
              <th>Customer</th>
              <th>Items</th>
              <th style={{ textAlign: "right" }}>Subtotal</th>
              <th style={{ textAlign: "right" }}>Discount</th>
              <th style={{ textAlign: "right" }}>Tax</th>
              <th style={{ textAlign: "right" }}>Grand Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSales.map((sale) => (
              <tr key={sale.id}>
                <td>
                  <strong style={{ color: "#4F46E5" }}>#{sale.invoiceNumber}</strong>
                </td>
                <td style={{ whiteSpace: "nowrap" }}>
                  <div style={{ fontSize: "12px", fontWeight: "600" }}>
                    {new Date(sale.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748B" }}>
                    {new Date(sale.date).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </td>
                <td>{sale.customerName || "Walk-in"}</td>
                <td>{sale.items?.length || 0} items</td>
                <td style={{ textAlign: "right" }}>{currency}{sale.subtotal?.toFixed(2)}</td>
                <td style={{ textAlign: "right", color: sale.discountTotal > 0 ? "#10B981" : "#64748B" }}>
                  {sale.discountTotal > 0 ? `-${currency}${sale.discountTotal}` : "—"}
                </td>
                <td style={{ textAlign: "right" }}>{currency}{sale.taxTotal?.toFixed(2)}</td>
                <td style={{ textAlign: "right" }}>
                  <strong style={{ fontSize: "14px", color: "var(--text-main)" }}>
                    {currency}{sale.grandTotal?.toFixed(2)}
                  </strong>
                </td>
                <td>
                  <span
                    className={`badge-pill ${
                      sale.paymentMethod === "UPI"
                        ? "badge-in-stock"
                        : sale.paymentMethod === "CASH"
                        ? "badge-paid"
                        : sale.paymentMethod === "CREDIT"
                        ? "badge-low-stock"
                        : "badge-draft"
                    }`}
                  >
                    {sale.paymentMethod}
                  </span>
                </td>
                <td>
                  <span
                    className={`badge-pill ${
                      sale.status === "REFUNDED"
                        ? "badge-out-of-stock"
                        : "badge-completed"
                    }`}
                  >
                    ● {sale.status}
                  </span>
                </td>
                <td style={{ textAlign: "right" }}>
                  <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                    <button
                      className="btn-secondary"
                      style={{ fontSize: "11px", padding: "4px 8px" }}
                      onClick={() => setSelectedSaleForReceipt(sale)}
                      title="Print / View Receipt"
                    >
                      <Icons.Printer size={13} />
                    </button>
                    {sale.status !== "REFUNDED" && (
                      <button
                        className="btn-danger"
                        style={{ fontSize: "11px", padding: "4px 8px" }}
                        onClick={() => openReturnModal(sale)}
                        title="Process Return / Refund"
                      >
                        <Icons.RotateCcw size={13} /> Return
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Receipt Modal */}
      {selectedSaleForReceipt && (
        <ThermalReceiptModal
          sale={selectedSaleForReceipt}
          settings={storeState.settings}
          onClose={() => setSelectedSaleForReceipt(null)}
        />
      )}

      {/* Return & Refund Modal */}
      {selectedSaleForReturn && (
        <div className="modal-overlay" onClick={() => setSelectedSaleForReturn(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleProcessRefund}>
              <div className="modal-header">
                <h3 className="modal-title">Return & Refund: Invoice #{selectedSaleForReturn.invoiceNumber}</h3>
                <button type="button" className="modal-close" onClick={() => setSelectedSaleForReturn(null)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ background: "var(--bg-muted)", padding: "10px", borderRadius: "6px", fontSize: "12px", border: "1px solid var(--border-subtle)" }}>
                  <div><strong>Customer:</strong> {selectedSaleForReturn.customerName}</div>
                  <div><strong>Total Paid:</strong> {currency}{selectedSaleForReturn.grandTotal} ({selectedSaleForReturn.paymentMethod})</div>
                </div>

                <div>
                  <label className="form-label">Return Reason</label>
                  <select
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    className="form-select"
                  >
                    <option value="Defective">○ Defective / Damaged Item</option>
                    <option value="Wrong Item">○ Wrong item delivered / billed</option>
                    <option value="Customer Changed Mind">○ Customer changed mind</option>
                  </select>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input
                    type="checkbox"
                    id="retStock"
                    checked={returnToStock}
                    onChange={(e) => setReturnToStock(e.target.checked)}
                  />
                  <label htmlFor="retStock" style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-main)", cursor: "pointer" }}>
                    Restock items into Inventory automatically
                  </label>
                </div>

                <div>
                  <label className="form-label">Return Note</label>
                  <input
                    type="text"
                    placeholder="e.g. Unopened item returned by customer"
                    value={refundNotes}
                    onChange={(e) => setRefundNotes(e.target.value)}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn-danger" style={{ justifyContent: "center", padding: "10px" }}>
                  Process Refund & Write Stock Action
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .sales-page {
          display: flex;
          flex-direction: column;
        }

        .sales-stats-grid {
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

        .stat-val {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .text-indigo { color: #4f46e5; }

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
      `}</style>
    </div>
  );
}
