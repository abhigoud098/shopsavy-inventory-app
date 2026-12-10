// app/customers/page.js - Customers & Udhar (Credit) Ledger
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function CustomersPage() {
  const [storeState, setStoreState] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [addCustModalOpen, setAddCustModalOpen] = useState(false);
  const [udharPayModalCust, setUdharPayModalCust] = useState(null);
  const [statementModalCust, setStatementModalCust] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [payMode, setPayMode] = useState("UPI");
  const [payNotes, setPayNotes] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    openingBalance: 0,
    creditLimit: 5000,
    notes: "",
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
  const customers = storeState.customers || [];
  const udharTx = storeState.udharTransactions || [];
  const shopName = storeState.settings?.shopName || "ShopSavy";

  const q = searchQuery.toLowerCase().trim();
  const filteredCustomers = customers.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      (c.email && c.email.toLowerCase().includes(q))
  );

  const totalUdhar = customers.reduce(
    (acc, c) => acc + (c.outstandingBalance || 0),
    0
  );

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    store.addCustomer(formData);
    setAddCustModalOpen(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      openingBalance: 0,
      creditLimit: 5000,
      notes: "",
    });
  };

  const handleRecordUdharPayment = (e) => {
    e.preventDefault();
    if (!udharPayModalCust || !payAmount) return;
    store.recordUdharPayment(
      udharPayModalCust.id,
      Number(payAmount),
      payMode,
      payNotes
    );
    setUdharPayModalCust(null);
    setPayAmount("");
    setPayNotes("");
  };

  const handleWhatsAppReminder = (c) => {
    const message = encodeURIComponent(
      `Namaste ${c.name},\n\nThis is a friendly reminder from *${shopName}* regarding your pending store balance.\n\n*Pending Balance Due: ${currency}${c.outstandingBalance}*\n\nYou can clear your balance via UPI to *${storeState.settings?.upiId || "shopsavy@upi"}* or visit the store.\n\nThank you for shopping with us!`
    );
    const cleanPhone = (c.phone || "").replace(/\D/g, "");
    window.open(`https://wa.me/91${cleanPhone}?text=${message}`, "_blank");
  };

  return (
    <div className="customers-page">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Customers & Udhar (Credit) Ledger</h1>
          <p className="page-subtitle">
            Manage customer credit, record Udhar repayments, generate account statements, and send 1-click WhatsApp reminders
          </p>
        </div>
        <button className="btn-primary" onClick={() => setAddCustModalOpen(true)}>
          <Icons.Plus size={16} /> Register Customer
        </button>
      </div>

      {/* KPI Stats Grid */}
      <div className="cust-stats-grid">
        <div className="retail-card stat-box">
          <span className="stat-label">Total Registered Customers</span>
          <span className="stat-val">{customers.length} accounts</span>
        </div>
        <div className="retail-card stat-box">
          <span className="stat-label">Total Pending Udhar in Market</span>
          <span className="stat-val text-amber">{currency}{totalUdhar.toLocaleString("en-IN")}</span>
        </div>
        <div className="retail-card stat-box">
          <span className="stat-label">Total Loyalty Points Distributed</span>
          <span className="stat-val text-indigo">
            {customers.reduce((acc, c) => acc + (c.loyaltyPoints || 0), 0)} pts
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="retail-card search-card" style={{ marginTop: "16px" }}>
        <div className="search-box">
          <Icons.Search size={16} color="#64748B" />
          <input
            type="text"
            placeholder="Search customer by name, mobile number, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Customers Cards Grid */}
      <div className="cust-grid" style={{ marginTop: "16px" }}>
        {filteredCustomers.map((c) => (
          <div key={c.id} className="retail-card customer-card">
            <div className="cust-top">
              <div>
                <h3 className="cust-name">{c.name}</h3>
                <span className="cust-phone">📞 {c.phone || "No phone"}</span>
              </div>
              <span className="loyalty-badge">⭐ {c.loyaltyPoints || 0} pts</span>
            </div>

            <div className="cust-metrics-box">
              <div className="m-row">
                <span className="m-lbl">Total Purchases:</span>
                <span className="m-val">{currency}{(c.totalPurchases || 0).toLocaleString("en-IN")}</span>
              </div>
              <div className="m-row">
                <span className="m-lbl">Total Bills / Orders:</span>
                <span className="m-val">{c.orderCount || 0} orders</span>
              </div>
              <div className="m-row">
                <span className="m-lbl">Credit Limit:</span>
                <span className="m-val">{currency}{(c.creditLimit || 5000).toLocaleString("en-IN")}</span>
              </div>
              {c.address && (
                <div className="m-row">
                  <span className="m-lbl">Address:</span>
                  <span className="m-val" style={{ maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {c.address}
                  </span>
                </div>
              )}
            </div>

            {/* Udhar Balance Area */}
            <div className="udhar-balance-section">
              <div className="bal-group">
                <span className="bal-lbl">Outstanding Udhar Balance</span>
                <span
                  className={`bal-val ${
                    c.outstandingBalance > 0 ? "text-amber" : "text-success"
                  }`}
                >
                  {currency}{(c.outstandingBalance || 0).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="cust-actions-row">
                <button
                  className="btn-secondary"
                  style={{ fontSize: "11px", padding: "5px 8px" }}
                  onClick={() => setStatementModalCust(c)}
                >
                  Statement
                </button>
                {c.outstandingBalance > 0 && (
                  <>
                    <button
                      className="btn-whatsapp-sm"
                      onClick={() => handleWhatsAppReminder(c)}
                      title="Send WhatsApp Reminder"
                    >
                      <Icons.Share2 size={13} /> Reminder
                    </button>
                    <button
                      className="btn-primary"
                      style={{ fontSize: "11px", padding: "5px 10px" }}
                      onClick={() => setUdharPayModalCust(c)}
                    >
                      Receive Pay
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Statement Modal */}
      {statementModalCust && (
        <div className="modal-overlay" onClick={() => setStatementModalCust(null)}>
          <div className="modal-box-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Udhar Account Statement: {statementModalCust.name}</h3>
              <button className="modal-close" onClick={() => setStatementModalCust(null)}>✕</button>
            </div>
            <div className="modal-scroll-body">
              <div style={{ display: "flex", justifyContent: "space-between", background: "var(--bg-muted)", padding: "12px", borderRadius: "8px", marginBottom: "16px", border: "1px solid var(--border-subtle)" }}>
                <div>
                  <strong>Customer:</strong> {statementModalCust.name} ({statementModalCust.phone})
                </div>
                <div>
                  <strong>Current Outstanding:</strong>{" "}
                  <span style={{ color: "#d97706", fontSize: "16px", fontWeight: "800" }}>
                    {currency}{statementModalCust.outstandingBalance.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <table className="retail-table" style={{ fontSize: "12px" }}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Reference</th>
                    <th>Notes</th>
                    <th style={{ textAlign: "right" }}>Amount</th>
                    <th style={{ textAlign: "right" }}>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {udharTx
                    .filter((tx) => tx.customerId === statementModalCust.id)
                    .map((tx) => (
                      <tr key={tx.id}>
                        <td>{new Date(tx.date).toLocaleDateString()}</td>
                        <td>
                          <span
                            className={`badge-pill ${
                              tx.type === "CREDIT_PURCHASE"
                                ? "badge-low-stock"
                                : tx.type === "PAYMENT_RECEIVED"
                                ? "badge-paid"
                                : "badge-draft"
                            }`}
                          >
                            {tx.type}
                          </span>
                        </td>
                        <td>{tx.reference || "—"}</td>
                        <td>{tx.notes || "—"}</td>
                        <td style={{ textAlign: "right" }}>
                          <strong style={{ color: tx.amount < 0 ? "#10B981" : "#D97706" }}>
                            {tx.amount < 0 ? "-" : "+"}{currency}{Math.abs(tx.amount).toLocaleString("en-IN")}
                          </strong>
                        </td>
                        <td style={{ textAlign: "right" }}>
                          <strong>{currency}{tx.balanceAfter.toLocaleString("en-IN")}</strong>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Record Udhar Payment Modal */}
      {udharPayModalCust && (
        <div className="modal-overlay" onClick={() => setUdharPayModalCust(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleRecordUdharPayment}>
              <div className="modal-header">
                <h3 className="modal-title">Record Repayment: {udharPayModalCust.name}</h3>
                <button type="button" className="modal-close" onClick={() => setUdharPayModalCust(null)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ background: "var(--bg-muted)", padding: "10px", borderRadius: "6px", border: "1px solid var(--border-subtle)" }}>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Current Balance Due:</span>
                  <div style={{ fontSize: "18px", fontWeight: "800", color: "#d97706" }}>
                    {currency}{udharPayModalCust.outstandingBalance.toLocaleString("en-IN")}
                  </div>
                </div>

                <div>
                  <label className="form-label">Payment Amount Received (₹) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={udharPayModalCust.outstandingBalance}
                    placeholder="e.g. 500"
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
                    <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
                    <option value="Cash">Cash</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cheque">Cheque</option>
                  </select>
                </div>

                <div>
                  <label className="form-label">Notes / Remarks</label>
                  <input
                    type="text"
                    placeholder="e.g. Cleared August grocery credit"
                    value={payNotes}
                    onChange={(e) => setPayNotes(e.target.value)}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Confirm Payment & Update Udhar Balance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {addCustModalOpen && (
        <div className="modal-overlay" onClick={() => setAddCustModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleAddCustomer}>
              <div className="modal-header">
                <h3 className="modal-title">Register Customer Profile</h3>
                <button type="button" className="modal-close" onClick={() => setAddCustModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div>
                  <label className="form-label">Customer Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Mobile Number</label>
                    <input
                      type="tel"
                      placeholder="9876500001"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      placeholder="rahul@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label">Address / Colony</label>
                  <input
                    type="text"
                    placeholder="Flat 302, Arera Colony, Bhopal"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Credit Limit (₹)</label>
                    <input
                      type="number"
                      value={formData.creditLimit}
                      onChange={(e) => setFormData({ ...formData, creditLimit: Number(e.target.value) })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Opening Udhar Due (₹)</label>
                    <input
                      type="number"
                      value={formData.openingBalance}
                      onChange={(e) => setFormData({ ...formData, openingBalance: Number(e.target.value) })}
                      className="form-input"
                    />
                  </div>
                </div>
                <div>
                  <label className="form-label">Customer Notes</label>
                  <input
                    type="text"
                    placeholder="e.g. Regular monthly buyer"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ justifyContent: "center", marginTop: "6px" }}>
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .customers-page {
          display: flex;
          flex-direction: column;
        }

        .cust-stats-grid {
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

        .text-amber { color: #d97706; }
        .text-indigo { color: #4f46e5; }
        .text-success { color: #10b981; }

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

        .cust-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .customer-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
        }

        .cust-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .cust-name {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
        }

        .cust-phone {
          font-size: 12px;
          color: #64748b;
        }

        .loyalty-badge {
          font-size: 11px;
          font-weight: 700;
          color: #4f46e5;
          background: #eef2ff;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .cust-metrics-box {
          background: #f8fafc;
          border-radius: 8px;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .m-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
        }

        .m-lbl { color: #64748b; }
        .m-val { font-weight: 600; color: #1e293b; }

        .udhar-balance-section {
          border-top: 1px solid #e2e8f0;
          padding-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .bal-group {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .bal-lbl {
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
        }

        .bal-val {
          font-size: 16px;
          font-weight: 800;
        }

        .cust-actions-row {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 6px;
        }

        .btn-whatsapp-sm {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #10b981;
          color: #ffffff;
          border: none;
          padding: 5px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Modals */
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
      `}</style>
    </div>
  );
}
