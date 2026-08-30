// app/purchasing/suppliers/page.js - Supplier Directory & Ledger
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function SuppliersPage() {
  const [storeState, setStoreState] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [payModalSupplier, setPayModalSupplier] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [payMode, setPayMode] = useState("Bank Transfer");
  const [payNotes, setPayNotes] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    contactPerson: "",
    phone: "",
    email: "",
    gstin: "",
    address: "",
    paymentTerms: "Net 15",
    openingBalance: 0,
  });

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const currency = storeState.settings?.currency || "₹";
  const suppliers = storeState.suppliers || [];
  const supplierTx = storeState.supplierTransactions || [];

  const q = searchQuery.toLowerCase().trim();
  const filteredSuppliers = suppliers.filter(
    (s) =>
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.contactPerson.toLowerCase().includes(q) ||
      s.phone.includes(q) ||
      s.gstin.toLowerCase().includes(q)
  );

  const totalOutstanding = suppliers.reduce(
    (acc, s) => acc + (s.outstandingBalance || 0),
    0
  );

  const handleAddSupplier = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    store.addSupplier(formData);
    setAddModalOpen(false);
    setFormData({
      name: "",
      contactPerson: "",
      phone: "",
      email: "",
      gstin: "",
      address: "",
      paymentTerms: "Net 15",
      openingBalance: 0,
    });
  };

  const handleRecordPayment = (e) => {
    e.preventDefault();
    if (!payModalSupplier || !payAmount) return;
    store.recordSupplierPayment(
      payModalSupplier.id,
      Number(payAmount),
      payMode,
      payNotes
    );
    setPayModalSupplier(null);
    setPayAmount("");
    setPayNotes("");
  };

  return (
    <div className="suppliers-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Suppliers & Vendor Management</h1>
          <p className="page-subtitle">
            Track vendor profiles, GSTINs, payment terms, goods purchase histories, and credit ledgers
          </p>
        </div>
        <button className="btn-primary" onClick={() => setAddModalOpen(true)}>
          <Icons.Plus size={16} /> Add Supplier
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="sup-stats-grid">
        <div className="retail-card stat-card">
          <span className="stat-label">Total Active Vendors</span>
          <span className="stat-val">{suppliers.length} suppliers</span>
        </div>
        <div className="retail-card stat-card">
          <span className="stat-label">Total Outstanding Dues to Pay</span>
          <span className="stat-val text-rose">{currency}{totalOutstanding.toLocaleString("en-IN")}</span>
        </div>
        <div className="retail-card stat-card">
          <span className="stat-label">Avg Payment Term</span>
          <span className="stat-val">Net 15 Days</span>
        </div>
      </div>

      {/* Search */}
      <div className="retail-card search-card" style={{ marginTop: "16px" }}>
        <div className="search-box">
          <Icons.Search size={16} color="#64748B" />
          <input
            type="text"
            placeholder="Search suppliers by business name, contact person, phone, or GSTIN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Supplier Grid */}
      <div className="suppliers-grid" style={{ marginTop: "16px" }}>
        {filteredSuppliers.map((s) => (
          <div key={s.id} className="retail-card supplier-card">
            <div className="sup-top">
              <div>
                <h3 className="sup-name">{s.name}</h3>
                <span className="sup-contact">Contact: {s.contactPerson || "Manager"}</span>
              </div>
              <span className="sup-rating">⭐ {s.rating || 4.8}</span>
            </div>

            <div className="sup-details-list">
              <div className="detail-row">
                <span className="detail-lbl">Phone:</span>
                <span className="detail-val">{s.phone || "—"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-lbl">GSTIN:</span>
                <span className="detail-val font-mono">{s.gstin || "—"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-lbl">Terms:</span>
                <span className="detail-val">{s.paymentTerms || "Net 15"}</span>
              </div>
              <div className="detail-row">
                <span className="detail-lbl">Address:</span>
                <span className="detail-val">{s.address || "Bhopal"}</span>
              </div>
            </div>

            <div className="sup-footer">
              <div className="balance-box">
                <span className="bal-lbl">Outstanding Balance</span>
                <span className="bal-val text-rose">
                  {currency}{(s.outstandingBalance || 0).toLocaleString("en-IN")}
                </span>
              </div>
              <button
                className="btn-secondary"
                style={{ fontSize: "12px" }}
                onClick={() => setPayModalSupplier(s)}
              >
                Record Payment
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Supplier Transactions Ledger Table */}
      <div className="retail-card" style={{ marginTop: "24px" }}>
        <h2 className="card-title">Recent Supplier Ledger Transactions</h2>
        <div className="retail-table-wrapper" style={{ marginTop: "12px" }}>
          <table className="retail-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Supplier</th>
                <th>Transaction Type</th>
                <th>Reference</th>
                <th style={{ textAlign: "right" }}>Amount</th>
                <th style={{ textAlign: "right" }}>Balance After</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {supplierTx.slice(0, 8).map((tx) => (
                <tr key={tx.id}>
                  <td>{new Date(tx.date).toLocaleDateString()}</td>
                  <td>
                    <strong>{tx.supplierName}</strong>
                  </td>
                  <td>
                    <span
                      className={`badge-pill ${
                        tx.type === "PURCHASE_BILL" ? "badge-low-stock" : "badge-in-stock"
                      }`}
                    >
                      {tx.type === "PURCHASE_BILL" ? "Purchase Bill" : "Payment Made"}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontFamily: "monospace", color: "#4F46E5" }}>
                      {tx.reference || "—"}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <strong style={{ color: tx.amount < 0 ? "#10B981" : "#EF4444" }}>
                      {tx.amount < 0 ? "-" : "+"}{currency}{Math.abs(tx.amount).toLocaleString("en-IN")}
                    </strong>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <strong>{currency}{tx.balanceAfter.toLocaleString("en-IN")}</strong>
                  </td>
                  <td>{tx.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Supplier Modal */}
      {addModalOpen && (
        <div className="modal-overlay" onClick={() => setAddModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleAddSupplier}>
              <div className="modal-header">
                <h3 className="modal-title">Add Supplier / Distributor</h3>
                <button type="button" className="modal-close" onClick={() => setAddModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div>
                  <label className="form-label">Company / Distributor Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sharma Distributors"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label">Contact Person</label>
                  <input
                    type="text"
                    placeholder="e.g. Rajesh Sharma"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 98260..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">GSTIN</label>
                    <input
                      type="text"
                      placeholder="23AABCS..."
                      value={formData.gstin}
                      onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    placeholder="Transport Nagar, Bhopal"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Payment Terms</label>
                    <select
                      value={formData.paymentTerms}
                      onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                      className="form-select"
                    >
                      <option value="Immediate / Cash">Immediate / Cash</option>
                      <option value="Net 7">Net 7 Days</option>
                      <option value="Net 15">Net 15 Days</option>
                      <option value="Net 30">Net 30 Days</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Opening Due (₹)</label>
                    <input
                      type="number"
                      value={formData.openingBalance}
                      onChange={(e) => setFormData({ ...formData, openingBalance: Number(e.target.value) })}
                      className="form-input"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center", marginTop: "8px" }}>
                  Save Supplier Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {payModalSupplier && (
        <div className="modal-overlay" onClick={() => setPayModalSupplier(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleRecordPayment}>
              <div className="modal-header">
                <h3 className="modal-title">Record Payment to {payModalSupplier.name}</h3>
                <button type="button" className="modal-close" onClick={() => setPayModalSupplier(null)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ background: "var(--bg-muted)", padding: "10px", borderRadius: "6px", border: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Current Outstanding:</span>
                  <div style={{ fontSize: "18px", fontWeight: "800", color: "#ef4444" }}>
                    {currency}{payModalSupplier.outstandingBalance.toLocaleString("en-IN")}
                  </div>
                </div>
                <div>
                  <label className="form-label">Payment Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={payModalSupplier.outstandingBalance}
                    placeholder="e.g. 5000"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="form-input"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="form-label">Payment Mode</label>
                  <select
                    value={payMode}
                    onChange={(e) => setPayMode(e.target.value)}
                    className="form-select"
                  >
                    <option value="Bank Transfer">Bank Transfer (NEFT / IMPS)</option>
                    <option value="UPI">UPI (GPay / PhonePe)</option>
                    <option value="Cash">Cash</option>
                    <option value="Cheque">Cheque</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Reference / Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. NEFT Txn #789012"
                    value={payNotes}
                    onChange={(e) => setPayNotes(e.target.value)}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Confirm Supplier Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .suppliers-page {
          display: flex;
          flex-direction: column;
        }

        .sup-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-card {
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

        .text-rose { color: #ef4444; }

        .search-card {
          padding: 12px 16px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
        }

        .suppliers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .supplier-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
        }

        .sup-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .sup-name {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
        }

        .sup-contact {
          font-size: 12px;
          color: #64748b;
        }

        .sup-rating {
          font-size: 12px;
          font-weight: 700;
          background: #fef3c7;
          color: #b45309;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .sup-details-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          background: #f8fafc;
          padding: 10px 12px;
          border-radius: 8px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
        }

        .detail-lbl {
          color: #64748b;
        }

        .detail-val {
          font-weight: 600;
          color: #1e293b;
        }

        .font-mono {
          font-family: monospace;
        }

        .sup-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #e2e8f0;
          padding-top: 10px;
        }

        .balance-box {
          display: flex;
          flex-direction: column;
        }

        .bal-lbl {
          font-size: 10px;
          color: #64748b;
          font-weight: 600;
        }

        .bal-val {
          font-size: 15px;
          font-weight: 800;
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
