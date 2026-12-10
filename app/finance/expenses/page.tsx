// app/finance/expenses/page.js - Shop Expenses & Net Profit Management
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";

export default function ExpensesPage() {
  const [storeState, setStoreState] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const [formData, setFormData] = useState({
    category: "Rent",
    amount: 0,
    date: new Date().toISOString().split("T")[0],
    paymentMode: "Bank Transfer",
    paidTo: "",
    description: "",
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
  const expenses = storeState.expenses || [];
  const sales = storeState.sales || [];

  // Financial calculations
  const totalSales = sales.reduce((acc, s) => acc + (s.grandTotal || 0), 0);
  let totalCOGS = 0;
  sales.forEach((s) => {
    (s.items || []).forEach((item) => {
      totalCOGS += (item.costPrice || 0) * (item.quantity || 1);
    });
  });

  const grossProfit = Math.max(0, totalSales - totalCOGS);
  const totalExpenses = expenses.reduce((acc, e) => acc + (e.amount || 0), 0);
  const netProfit = grossProfit - totalExpenses;

  const filteredExpenses =
    categoryFilter === "ALL"
      ? expenses
      : expenses.filter((e) => e.category === categoryFilter);

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (formData.amount <= 0) return;
    store.addExpense(formData);
    setAddModalOpen(false);
    setFormData({
      category: "Rent",
      amount: 0,
      date: new Date().toISOString().split("T")[0],
      paymentMode: "Bank Transfer",
      paidTo: "",
      description: "",
    });
  };

  const handleDeleteExpense = (id) => {
    if (confirm("Delete this expense record?")) {
      store.deleteExpense(id);
    }
  };

  return (
    <div className="expenses-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Shop Operating Expenses & Net Profit</h1>
          <p className="page-subtitle">
            Track overhead costs (Rent, Salaries, Electricity, Freight) to see true Net Business Profit
          </p>
        </div>
        <button className="btn-primary" onClick={() => setAddModalOpen(true)}>
          <Icons.Plus size={16} /> Record Expense
        </button>
      </div>

      {/* P&L Formula Banner */}
      <div className="pl-formula-card">
        <div className="pl-step">
          <span className="pl-lbl">Total Sales</span>
          <span className="pl-val">{currency}{totalSales.toLocaleString("en-IN")}</span>
        </div>
        <span className="pl-math">-</span>
        <div className="pl-step">
          <span className="pl-lbl">COGS (Stock Cost)</span>
          <span className="pl-val">{currency}{totalCOGS.toLocaleString("en-IN")}</span>
        </div>
        <span className="pl-math">=</span>
        <div className="pl-step">
          <span className="pl-lbl">Gross Profit</span>
          <span className="pl-val text-success">{currency}{grossProfit.toLocaleString("en-IN")}</span>
        </div>
        <span className="pl-math">-</span>
        <div className="pl-step">
          <span className="pl-lbl">Shop Expenses</span>
          <span className="pl-val text-rose">{currency}{totalExpenses.toLocaleString("en-IN")}</span>
        </div>
        <span className="pl-math">=</span>
        <div className="pl-step highlight-net">
          <span className="pl-lbl">NET PROFIT</span>
          <span className={`pl-val ${netProfit >= 0 ? "text-emerald" : "text-rose"}`}>
            {currency}{netProfit.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="retail-card filter-card" style={{ marginTop: "16px" }}>
        <div className="filter-row">
          <Dropdown
            label="Expense Category"
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { value: "ALL", label: `All Categories (${expenses.length})`, icon: "💰" },
              { value: "Rent", label: "Store Rent & Lease", icon: "🏢" },
              { value: "Electricity", label: "Electricity & Power", icon: "⚡" },
              { value: "Staff Salary", label: "Staff Salary & Wages", icon: "👥" },
              { value: "Delivery & Freight", label: "Delivery & Logistics", icon: "🚚" },
              { value: "Internet & Software", label: "Software & POS Tools", icon: "💻" },
              { value: "Miscellaneous", label: "Miscellaneous / Tea & Water", icon: "📦" },
            ]}
            placeholder="All Categories"
            minWidth="230px"
          />
        </div>
      </div>

      {/* Expenses Table */}
      <div className="retail-table-wrapper" style={{ marginTop: "16px" }}>
        <table className="retail-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description / Purpose</th>
              <th>Paid To</th>
              <th>Payment Mode</th>
              <th style={{ textAlign: "right" }}>Amount</th>
              <th style={{ textAlign: "right" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((e) => (
              <tr key={e.id}>
                <td>{e.date}</td>
                <td>
                  <span className="category-pill">{e.category}</span>
                </td>
                <td>
                  <strong>{e.description || e.category}</strong>
                </td>
                <td>{e.paidTo || "—"}</td>
                <td>{e.paymentMode}</td>
                <td style={{ textAlign: "right" }}>
                  <strong style={{ fontSize: "14px", color: "#EF4444" }}>
                    {currency}{e.amount?.toLocaleString("en-IN")}
                  </strong>
                </td>
                <td style={{ textAlign: "right" }}>
                  <button
                    className="btn-del-sm"
                    onClick={() => handleDeleteExpense(e.id)}
                    title="Delete Expense"
                  >
                    <Icons.Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Expense Modal */}
      {addModalOpen && (
        <div className="modal-overlay" onClick={() => setAddModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleAddExpense}>
              <div className="modal-header">
                <h3 className="modal-title">Record Operating Expense</h3>
                <button type="button" className="modal-close" onClick={() => setAddModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <label className="form-label">Expense Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="form-select"
                  >
                    <option value="Rent">Rent (Shop / Godown)</option>
                    <option value="Electricity">Electricity & Utility Bills</option>
                    <option value="Staff Salary">Staff Salaries & Wages</option>
                    <option value="Delivery & Freight">Delivery & Transport Freight</option>
                    <option value="Internet & Software">Internet, Phone & Tech</option>
                    <option value="Packaging">Packaging Rolls & Bags</option>
                    <option value="Miscellaneous">Miscellaneous / Tea & Snacks</option>
                  </select>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Amount (₹) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      placeholder="e.g. 2000"
                      value={formData.amount || ""}
                      onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                      className="form-input"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="form-label">Date *</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Payment Mode</label>
                    <select
                      value={formData.paymentMode}
                      onChange={(e) => setFormData({ ...formData, paymentMode: e.target.value })}
                      className="form-select"
                    >
                      <option value="Bank Transfer">Bank Transfer (NEFT/IMPS)</option>
                      <option value="UPI">UPI (GPay/PhonePe)</option>
                      <option value="Cash">Cash</option>
                      <option value="Card">Card</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Paid To / Payee</label>
                    <input
                      type="text"
                      placeholder="e.g. Landlord / Power board"
                      value={formData.paidTo}
                      onChange={(e) => setFormData({ ...formData, paidTo: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Description / Purpose</label>
                  <input
                    type="text"
                    placeholder="e.g. August shop rent"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Save Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .expenses-page {
          display: flex;
          flex-direction: column;
        }

        .pl-formula-card {
          display: flex;
          align-items: center;
          justify-content: space-around;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
          flex-wrap: wrap;
          gap: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .pl-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .pl-lbl {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .pl-val {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .highlight-net {
          background: #f8fafc;
          border: 2px solid #4f46e5;
          padding: 6px 14px;
          border-radius: 8px;
        }

        .pl-math {
          font-size: 20px;
          font-weight: 800;
          color: #94a3b8;
        }

        .text-success { color: #10b981; }
        .text-rose { color: #ef4444; }
        .text-emerald { color: #047857; }

        .filter-card {
          padding: 12px 16px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
        }

        .category-pill {
          background: #f1f5f9;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 4px;
          color: #475569;
        }

        .btn-del-sm {
          background: transparent;
          border: 1px solid #fee2e2;
          color: #ef4444;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
        }

        .btn-del-sm:hover {
          background: #fef2f2;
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

        /* Dark Mode Overrides */
        :global([data-theme="dark"]) .pl-formula-card {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .pl-val {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .pl-lbl {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .highlight-net {
          background: #0b0f14 !important;
          border-color: #6366f1 !important;
        }

        :global([data-theme="dark"]) .category-pill {
          background: #1e293b !important;
          color: #cbd5e1 !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-box {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        :global([data-theme="dark"]) .modal-header {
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
