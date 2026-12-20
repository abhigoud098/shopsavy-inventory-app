// app/manage/settings/page.js - Store & POS Settings
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function SettingsPage() {
  const router = useRouter();
  const [storeState, setStoreState] = useState(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    shopName: "",
    tagline: "",
    phone: "",
    email: "",
    gstin: "",
    address: "",
    currency: "₹",
    currencyCode: "INR",
    timezone: "Asia/Kolkata",
    invoicePrefix: "INV-",
    defaultTaxRate: 5,
    taxInclusive: true,
    receiptFooter: "",
    upiId: "",
    allowNegativeStock: false,
    defaultReorderThreshold: 10,
    expiryWarningDays: 7,
  });

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    if (store.getState()?.settings) {
      setFormData({
        ...store.getState().settings,
        shopName: "",
        tagline: "",
        phone: "",
        email: "",
        gstin: "",
        currency: "",
        address: "",
      });
    }
    const unsub = store.subscribe((st) => {
      setStoreState({ ...st });
    });
    return unsub;
  }, []);

  if (!storeState) return null;

  const store = getRetailStore();

  const handleSave = (e) => {
    e.preventDefault();
    store.updateSettings(formData);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleBackupExport = () => {
    store.exportBackupJSON();
  };

  const handleRestoreClick = () => {
    fileInputRef.current?.click();
  };

  const handleRestoreFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      if (typeof text === "string") {
        const success = store.importBackupJSON(text);
        if (success) {
          alert("Database successfully restored from backup!");
        } else {
          alert("Invalid backup JSON file.");
        }
      }
    };
    reader.readAsText(file);
  };

  const handleResetDemoData = () => {
    if (
      confirm(
        "Are you sure you want to reset all data back to the demo store state? Any unsaved custom sales will be overwritten."
      )
    ) {
      store.resetToDemoData();
      alert("ShopSavy reset to standard seed retail dataset!");
    }
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to log out of your ShopSavy session?")) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("number");
        localStorage.removeItem("shopsavy_user");
        localStorage.removeItem("shopsavy_auth");
      }
      router.push("/welcome");
    }
  };

  return (
    <div className="settings-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Store & POS Settings</h1>
          <p className="page-subtitle">
            Configure store profile, GSTIN, receipt templates, UPI QR IDs, and manage database backups
          </p>
        </div>
      </div>

      {savedNotice && (
        <div className="saved-banner">
          <Icons.CheckCircle size={18} color="#10B981" />
          <span>Settings saved successfully and synced across all store registers!</span>
        </div>
      )}

      {/* 1. Shop & Business Identity */}
      <form onSubmit={handleSave}>
        <div className="retail-card form-section">
          <h2 className="section-title">Shop & Business Identity</h2>
          <p className="section-sub">Displayed on customer receipts, invoices, and supplier purchase orders</p>

          <div className="form-grid">
            <div className="grid-span-2">
              <label className="form-label">Shop / Store Name *</label>
              <input
                type="text"
                required
                placeholder="Enter shop / store name"
                value={formData.shopName}
                onChange={(e) => setFormData({ ...formData, shopName: e.target.value })}
                className="form-input"
              />
            </div>

            <div className="grid-span-2">
              <label className="form-label">Shop Tagline / Slogan</label>
              <input
                type="text"
                placeholder="Enter shop tagline or slogan"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Phone Number *</label>
              <input
                type="text"
                required
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Email Address</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">GSTIN Identification Number</label>
              <input
                type="text"
                placeholder="Enter GSTIN number"
                value={formData.gstin}
                onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                className="form-input font-mono"
              />
            </div>

            <div>
              <label className="form-label">Currency Symbol</label>
              <input
                type="text"
                placeholder="₹"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="form-input"
                style={{ width: "80px" }}
              />
            </div>

            <div className="grid-span-2">
              <label className="form-label">Complete Store Physical Address</label>
              <textarea
                rows={2}
                placeholder="Enter complete store address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="form-input"
              />
            </div>
          </div>
        </div>

        {/* 2. Billing & Receipts Configuration */}
        <div className="retail-card form-section" style={{ marginTop: "24px" }}>
          <h2 className="section-title">Billing & Thermal Receipt Printing</h2>
          <p className="section-sub">Settings for POS checkout slips and digital payments</p>

          <div className="form-grid">
            <div>
              <label className="form-label">Invoice Prefix</label>
              <input
                type="text"
                value={formData.invoicePrefix}
                onChange={(e) => setFormData({ ...formData, invoicePrefix: e.target.value })}
                className="form-input font-mono"
              />
            </div>

            <div>
              <label className="form-label">Store UPI VPA (for QR code payments)</label>
              <input
                type="text"
                placeholder="e.g. shopsavy@upi"
                value={formData.upiId}
                onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                className="form-input font-mono"
              />
            </div>

            <div className="grid-span-2">
              <label className="form-label">Receipt Footer Message</label>
              <input
                type="text"
                value={formData.receiptFooter}
                onChange={(e) => setFormData({ ...formData, receiptFooter: e.target.value })}
                className="form-input"
              />
            </div>
          </div>
        </div>

        {/* 3. Inventory Controls */}
        <div className="retail-card form-section" style={{ marginTop: "24px" }}>
          <h2 className="section-title">Inventory Controls & Alerts</h2>
          <p className="section-sub">Configure automatic stock warning triggers</p>

          <div className="form-grid">
            <div>
              <label className="form-label">Default Low-Stock Alert Threshold (Units)</label>
              <input
                type="number"
                min={1}
                value={formData.defaultReorderThreshold}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    defaultReorderThreshold: Number(e.target.value),
                  })
                }
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label">Expiry Warning Advance Days</label>
              <input
                type="number"
                min={1}
                value={formData.expiryWarningDays}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    expiryWarningDays: Number(e.target.value),
                  })
                }
                className="form-input"
              />
            </div>
          </div>
        </div>

        <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
          <button type="submit" className="btn-primary" style={{ padding: "10px 24px" }}>
            <Icons.CheckCircle size={16} /> Save All Settings
          </button>
        </div>
      </form>

      {/* 4. Data Backup & Recovery Section */}
      <div className="retail-card form-section" style={{ marginTop: "24px" }}>
        <h2 className="section-title">Data Backup, Restore & Maintenance</h2>
        <p className="section-sub">Export encrypted JSON snapshot of your entire store database or reset demo data</p>

        <div className="backup-actions-row">
          <button type="button" className="btn-secondary" onClick={handleBackupExport}>
            <Icons.Download size={16} /> Export Full Store JSON Backup
          </button>
          <button type="button" className="btn-secondary" onClick={handleRestoreClick}>
            <Icons.Upload size={16} /> Restore from JSON Backup
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleRestoreFile}
            accept=".json"
            style={{ display: "none" }}
          />
          <button
            type="button"
            className="btn-danger"
            onClick={handleResetDemoData}
            style={{ marginLeft: "auto" }}
          >
            <Icons.RotateCcw size={16} /> Reset to Demo Store
          </button>
        </div>
      </div>

      {/* 5. Account & Session Management (Logout) */}
      <div className="retail-card form-section" style={{ marginTop: "24px", borderLeft: "4px solid #ef4444" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Icons.ShieldCheck size={18} color="#4F46E5" /> Active Session & Account
            </h2>
            <p className="section-sub" style={{ margin: "4px 0 0" }}>
              Logged in as <strong>{store.getCurrentStaff()?.name || "Store Administrator"}</strong> ({store.getCurrentStaff()?.role || "ADMIN"}) • Store: <strong>{formData.shopName || "ShopSavy Main"}</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="btn-logout"
          >
            <Icons.LogOut size={16} /> Log Out
          </button>
        </div>
      </div>

      <style jsx>{`
        .settings-page {
          display: flex;
          flex-direction: column;
        }

        .saved-banner {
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

        .form-section {
          padding: 20px 24px;
        }

        .section-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
        }

        .section-sub {
          font-size: 12px;
          color: var(--text-muted, #64748b);
          margin-bottom: 16px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .grid-span-2 {
          grid-column: span 2;
        }

        .font-mono {
          font-family: monospace;
        }

        .backup-actions-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 14px;
        }

        .btn-logout {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
          padding: 10px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-logout:hover {
          background: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25);
          transform: translateY(-1px);
        }

        :global([data-theme="dark"]) .btn-logout {
          background: #450a0a;
          color: #fca5a5;
          border-color: #7f1d1d;
        }

        :global([data-theme="dark"]) .btn-logout:hover {
          background: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
        }

        :global([data-theme="dark"]) .saved-banner {
          background: #064e3b;
          border-color: #047857;
          color: #6ee7b7;
        }

        :global([data-theme="dark"]) .section-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .section-sub {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}
