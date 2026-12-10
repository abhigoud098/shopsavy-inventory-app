// app/manage/staff/page.js - Staff Accounts & Role-Based Access Control (RBAC)
"use client";

import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";
import { apiClient } from "@/frontend/lib/axios";

export default function StaffPage() {
  const [storeState, setStoreState] = useState(null);
  const [addStaffModalOpen, setAddStaffModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    role: "CASHIER",
    pin: "1111",
    avatar: "👤",
  });

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();
  const staff = storeState.staff || [];
  const currentStaff = store.getCurrentStaff();

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Name and phone number are required.");
      return;
    }

    try {
      const { data } = await apiClient.post("/api/staff", formData);
      if (!data?.success) {
        toast.error(data?.error || "Failed to add staff.");
        return;
      }
      storeState.staff = [...storeState.staff, data.staff];
      store.logActivity("STAFF_ADDED", `Created staff member ${data.staff.name} (${data.staff.role})`);
      store.saveState();
      toast.success(`${data.staff.name} added! They can now sign in with Phone + PIN.`);
      setAddStaffModalOpen(false);
    } catch (err: any) {
      toast.error(err?.response?.data?.error || "Failed to create staff member.");
    }
  };

  const handleToggleActive = async (id: string) => {
    const target = storeState.staff.find((s: any) => s.id === id);
    if (!target) return;
    try {
      const { data } = await apiClient.patch("/api/staff", {
        id,
        active: !target.active,
      });
      if (data?.success) {
        storeState.staff = storeState.staff.map((s: any) =>
          s.id === id ? { ...s, active: !s.active } : s
        );
        store.saveState();
        toast.success(`Staff status updated.`);
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.error || "Failed to update staff status.");
    }
  };

  const permissionsMatrix = [
    { capability: "Process POS Sales Checkout", owner: true, manager: true, cashier: true, inv: true, acc: true },
    { capability: "View Product Catalog", owner: true, manager: true, cashier: true, inv: true, acc: true },
    { capability: "View Purchase Cost & Gross Profit", owner: true, manager: true, cashier: false, inv: false, acc: true },
    { capability: "Change Product Selling Prices", owner: true, manager: true, cashier: false, inv: false, acc: false },
    { capability: "Perform Stock Counts & Adjustments", owner: true, manager: true, cashier: false, inv: true, acc: false },
    { capability: "Create & Receive Purchase Orders", owner: true, manager: true, cashier: false, inv: true, acc: false },
    { capability: "Record Operational Expenses", owner: true, manager: true, cashier: false, inv: false, acc: true },
    { capability: "View Executive Business & Tax Reports", owner: true, manager: true, cashier: false, inv: false, acc: true },
    { capability: "Manage Staff & User Permissions", owner: true, manager: false, cashier: false, inv: false, acc: false },
    { capability: "Store Settings & Database Backup", owner: true, manager: false, cashier: false, inv: false, acc: false },
  ];

  return (
    <div className="staff-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Staff Accounts & Role Permissions (RBAC)</h1>
          <p className="page-subtitle">
            Configure employee roles (Owner, Manager, Cashier, Inventory Manager, Accountant) to safeguard financial data
          </p>
        </div>
        <button className="btn-primary" onClick={() => setAddStaffModalOpen(true)}>
          <Icons.Plus size={16} /> Add Staff Account
        </button>
      </div>

      {/* Staff Accounts Grid */}
      <div className="staff-grid">
        {staff.map((s) => {
          const isCurrent = s.id === storeState.currentStaffId;
          return (
            <div key={s.id} className={`retail-card staff-card ${isCurrent ? "staff-current" : ""}`}>
              <div className="staff-top">
                <span className="staff-avatar">{s.avatar}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <h3 className="staff-name">{s.name}</h3>
                    {isCurrent && <span className="active-user-pill">Active Session</span>}
                  </div>
                  <span className="staff-role">{s.role}</span>
                </div>
              </div>

              <div className="staff-info-box">
                <div className="info-line">
                  <span className="info-label">Phone:</span>
                  <strong>{s.phone}</strong>
                </div>
                <div className="info-line">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{s.email}</span>
                </div>
                <div className="info-line">
                  <span className="info-label">Passcode PIN:</span>
                  <span className="info-value" style={{ fontFamily: "monospace" }}>•••• ({s.pin})</span>
                </div>
              </div>

              <div className="staff-card-footer">
                {!isCurrent && (
                  <button
                    className="btn-secondary"
                    style={{ fontSize: "11px", padding: "5px 10px" }}
                    onClick={() => store.setCurrentStaff(s.id)}
                  >
                    Switch to this User
                  </button>
                )}
                <button
                  className="btn-secondary"
                  style={{ fontSize: "11px", padding: "5px 8px" }}
                  onClick={() => handleToggleActive(s.id)}
                >
                  {s.active ? "● Active" : "○ Disabled"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Role Capabilities Matrix Table */}
      <div className="retail-card" style={{ marginTop: "24px" }}>
        <h2 className="card-title">Role Permissions & Capabilities Matrix</h2>
        <p className="card-sub" style={{ marginBottom: "16px" }}>
          Granular role definitions enforced across UI and transaction business logic
        </p>

        <div className="retail-table-wrapper">
          <table className="retail-table">
            <thead>
              <tr>
                <th>Capability / Action</th>
                <th style={{ textAlign: "center" }}>👑 Owner</th>
                <th style={{ textAlign: "center" }}>👔 Manager</th>
                <th style={{ textAlign: "center" }}>🧾 Cashier</th>
                <th style={{ textAlign: "center" }}>📦 Inventory Mgr</th>
                <th style={{ textAlign: "center" }}>📊 Accountant</th>
              </tr>
            </thead>
            <tbody>
              {permissionsMatrix.map((row, idx) => (
                <tr key={idx}>
                  <td><strong>{row.capability}</strong></td>
                  <td style={{ textAlign: "center" }}>{row.owner ? "✅" : "❌"}</td>
                  <td style={{ textAlign: "center" }}>{row.manager ? "✅" : "❌"}</td>
                  <td style={{ textAlign: "center" }}>{row.cashier ? "✅" : "❌"}</td>
                  <td style={{ textAlign: "center" }}>{row.inv ? "✅" : "❌"}</td>
                  <td style={{ textAlign: "center" }}>{row.acc ? "✅" : "❌"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Staff Modal */}
      {addStaffModalOpen && (
        <div className="modal-overlay" onClick={() => setAddStaffModalOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleAddStaff}>
              <div className="modal-header">
                <h3 className="modal-title">Create Staff Account</h3>
                <button type="button" className="modal-close" onClick={() => setAddStaffModalOpen(false)}>✕</button>
              </div>
              <div className="modal-body" style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Role</label>
                    <Dropdown
                      value={formData.role}
                      onChange={(val) => setFormData({ ...formData, role: val })}
                      minWidth="100%"
                      options={[
                        { value: "CASHIER", label: "Cashier", sub: "POS billing only" },
                        { value: "MANAGER", label: "Manager", sub: "Store supervisor" },
                        { value: "INVENTORY_MANAGER", label: "Inventory Manager", sub: "Stock & POs" },
                        { value: "ACCOUNTANT", label: "Accountant", sub: "Finance & GST" },
                        { value: "OWNER", label: "Owner", sub: "Full access" },
                      ]}
                    />
                  </div>
                  <div>
                    <label className="form-label">Avatar Icon</label>
                    <Dropdown
                      value={formData.avatar}
                      onChange={(val) => setFormData({ ...formData, avatar: val })}
                      minWidth="100%"
                      options={[
                        { value: "👤", label: "Default", icon: "👤" },
                        { value: "👔", label: "Manager", icon: "👔" },
                        { value: "🧾", label: "Cashier", icon: "🧾" },
                        { value: "📦", label: "Warehouse", icon: "📦" },
                        { value: "👑", label: "Owner", icon: "👑" },
                      ]}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <div>
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Login PIN (4-digits)</label>
                    <input
                      type="text"
                      maxLength={4}
                      placeholder="1234"
                      value={formData.pin}
                      onChange={(e) => setFormData({ ...formData, pin: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    placeholder="staff@shopsavy.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .staff-page {
          display: flex;
          flex-direction: column;
        }

        .staff-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
        }

        .staff-card {
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: var(--radius-lg, 12px);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: all 0.2s ease;
        }

        .staff-current {
          border-color: var(--primary, #4f46e5);
          box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2);
        }

        .staff-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .staff-avatar {
          font-size: 26px;
          background: var(--bg-muted, #f1f5f9);
          border: 1px solid var(--border-subtle, #e2e8f0);
          width: 44px;
          height: 44px;
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .staff-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
          margin: 0;
        }

        .active-user-pill {
          font-size: 9px;
          font-weight: 700;
          color: var(--primary, #4f46e5);
          background: var(--primary-light, #eef2ff);
          border: 1px solid rgba(79, 70, 229, 0.2);
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
        }

        .staff-role {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted, #64748b);
          text-transform: uppercase;
        }

        .staff-info-box {
          background: var(--bg-muted, #f8fafc);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 8px;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .info-line {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: var(--text-muted, #64748b);
        }

        .info-line strong {
          color: var(--text-main, #1e293b);
        }

        .info-line .info-value {
          color: var(--text-body, #334155);
        }

        .staff-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-subtle, #e2e8f0);
          padding-top: 10px;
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
          border: 1px solid var(--border-subtle, #e2e8f0);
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
          background: var(--bg-muted, #f8fafc);
          border-bottom: 1px solid var(--border-subtle, #e2e8f0);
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

        /* Dark Mode Specific Overrides */
        :global([data-theme="dark"]) .staff-card {
          background: #111827 !important;
          border-color: #1f2937 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .staff-card.staff-current {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.25) !important;
        }

        :global([data-theme="dark"]) .staff-avatar {
          background: #1e293b !important;
          border-color: #334155 !important;
        }

        :global([data-theme="dark"]) .staff-name {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .staff-role {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .active-user-pill {
          color: #c7d2fe !important;
          background: #1e1b4b !important;
          border: 1px solid #312e81 !important;
        }

        :global([data-theme="dark"]) .staff-info-box {
          background: #1e293b !important;
          border-color: #334155 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .info-line {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .info-line strong {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .info-line .info-value,
        :global([data-theme="dark"]) .info-line span:not(.info-label) {
          color: #cbd5e1 !important;
        }

        :global([data-theme="dark"]) .info-line .info-label {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .staff-card-footer {
          border-top-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .modal-box {
          background: #111827 !important;
          border-color: #1f2937 !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5) !important;
        }

        :global([data-theme="dark"]) .modal-header {
          background: #1e293b !important;
          border-bottom-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .modal-close:hover {
          color: #f8fafc !important;
        }
      `}</style>
    </div>
  );
}
