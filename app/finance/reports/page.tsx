// app/finance/reports/page.js - Business Intelligence Analytics Suite
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";

export default function ReportsPage() {
  const [storeState, setStoreState] = useState(null);
  const [activeReportTab, setActiveReportTab] = useState("PL"); // PL, SALES, VALUATION, GST, VELOCITY

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const currency = storeState.settings?.currency || "₹";
  const products = storeState.products || [];
  const sales = storeState.sales || [];
  const expenses = storeState.expenses || [];
  const categories = storeState.categories || [];

  // P&L Calculations
  const totalRevenue = sales.reduce((acc, s) => acc + (s.grandTotal || 0), 0);
  let totalCOGS = 0;
  let totalTaxCollected = 0;
  let totalDiscountsGiven = 0;

  sales.forEach((s) => {
    totalTaxCollected += s.taxTotal || 0;
    totalDiscountsGiven += s.discountTotal || 0;
    (s.items || []).forEach((item) => {
      totalCOGS += (item.costPrice || 0) * (item.quantity || 1);
    });
  });

  const grossProfit = Math.max(0, totalRevenue - totalCOGS);
  const totalOperatingExpenses = expenses.reduce((acc, e) => acc + (e.amount || 0), 0);
  const netProfit = grossProfit - totalOperatingExpenses;
  const netMargin = totalRevenue > 0 ? ((netProfit / totalRevenue) * 100).toFixed(1) : "0.0";

  // Inventory Valuation Calculations
  let totalAssetValueAtCost = 0;
  let totalAssetValueAtRetail = 0;
  products.forEach((p) => {
    totalAssetValueAtCost += (p.purchasePrice || 0) * (p.stock || 0);
    totalAssetValueAtRetail += (p.sellingPrice || 0) * (p.stock || 0);
  });
  const potentialInventoryProfit = totalAssetValueAtRetail - totalAssetValueAtCost;

  // Payment Breakdown
  const paymentBreakdown = {
    UPI: sales.filter((s) => s.paymentMethod === "UPI").reduce((acc, s) => acc + s.grandTotal, 0),
    CASH: sales.filter((s) => s.paymentMethod === "CASH").reduce((acc, s) => acc + s.grandTotal, 0),
    CARD: sales.filter((s) => s.paymentMethod === "CARD").reduce((acc, s) => acc + s.grandTotal, 0),
    CREDIT: sales.filter((s) => s.paymentMethod === "CREDIT").reduce((acc, s) => acc + s.grandTotal, 0),
  };

  // Export CSV
  const handleExportReportCSV = () => {
    let rows = [];
    let title = "report";

    if (activeReportTab === "PL") {
      title = "profit_and_loss";
      rows = [
        ["Metric", "Amount (INR)"],
        ["Total Revenue / Sales", totalRevenue],
        ["Cost of Goods Sold (COGS)", totalCOGS],
        ["Gross Profit", grossProfit],
        ["Operating Expenses", totalOperatingExpenses],
        ["Net Business Profit", netProfit],
        ["Net Margin %", `${netMargin}%`],
      ];
    } else if (activeReportTab === "VALUATION") {
      title = "inventory_valuation";
      rows = [
        ["Product Name", "SKU", "Stock", "Cost Price", "Selling Price", "Total Cost Value", "Total Retail Value"],
        ...products.map((p) => [
          `"${p.name}"`,
          `"${p.sku}"`,
          p.stock,
          p.purchasePrice,
          p.sellingPrice,
          p.stock * p.purchasePrice,
          p.stock * p.sellingPrice,
        ]),
      ];
    }

    const csvContent =
      "data:text/csv;charset=utf-8," + rows.map((e) => e.join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `shopsavy_${title}_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="reports-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Business Intelligence & Financial Reports</h1>
          <p className="page-subtitle">
            Executive insights: Profit & Loss, Inventory Asset Valuation, GST Filing, and Product Velocity
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button className="btn-secondary" onClick={handleExportReportCSV}>
            <Icons.Download size={16} /> Export Active Report CSV
          </button>
          <button className="btn-primary" onClick={() => window.print()}>
            <Icons.Printer size={16} /> Print Report
          </button>
        </div>
      </div>

      {/* Report Category Navigation Tabs */}
      <div className="reports-nav-tabs">
        <button
          className={`rep-tab ${activeReportTab === "PL" ? "rep-active" : ""}`}
          onClick={() => setActiveReportTab("PL")}
        >
          <Icons.TrendingUp size={16} /> Profit & Loss Statement
        </button>
        <button
          className={`rep-tab ${activeReportTab === "VALUATION" ? "rep-active" : ""}`}
          onClick={() => setActiveReportTab("VALUATION")}
        >
          <Icons.Layers size={16} /> Inventory Asset Valuation
        </button>
        <button
          className={`rep-tab ${activeReportTab === "SALES" ? "rep-active" : ""}`}
          onClick={() => setActiveReportTab("SALES")}
        >
          <Icons.DollarSign size={16} /> Sales & Payment Breakdown
        </button>
        <button
          className={`rep-tab ${activeReportTab === "GST" ? "rep-active" : ""}`}
          onClick={() => setActiveReportTab("GST")}
        >
          <Icons.FileText size={16} /> GST / Tax Summary
        </button>
        <button
          className={`rep-tab ${activeReportTab === "VELOCITY" ? "rep-active" : ""}`}
          onClick={() => setActiveReportTab("VELOCITY")}
        >
          <Icons.Package size={16} /> Product Velocity & Dead Stock
        </button>
      </div>

      {/* 1. PROFIT & LOSS REPORT */}
      {activeReportTab === "PL" && (
        <div className="report-content-card retail-card">
          <div className="rep-card-header">
            <div>
              <h2 className="rep-title">Profit &amp; Loss Summary</h2>
              <span className="rep-period">
                Current Period •{" "}
                {storeState.settings?.stores?.[0]?.name ||
                  storeState.settings?.shopName ||
                  "My Store"}
              </span>
            </div>
            <span className={`margin-badge ${netProfit >= 0 ? "badge-in-stock" : "badge-out-of-stock"}`}>
              {netMargin}% Profit Margin
            </span>
          </div>

          <div className="pl-table-box">
            <div className="pl-line-item major-row">
              <div>
                <div>Total Sales</div>
                <div style={{ fontSize: "12px", fontWeight: 400, color: "#64748b" }}>
                  Money earned from customer bills
                </div>
              </div>
              <span>{currency}{totalRevenue.toLocaleString("en-IN")}</span>
            </div>

            <div className="pl-sub-line">
              <span>Discounts Given</span>
              <span className={totalDiscountsGiven > 0 ? "text-rose" : ""}>
                {totalDiscountsGiven > 0 ? `-${currency}${totalDiscountsGiven.toLocaleString("en-IN")}` : `${currency}0`}
              </span>
            </div>

            <div className="pl-divider"></div>

            <div className="pl-line-item major-row">
              <div>
                <div>Product Cost</div>
                <div style={{ fontSize: "12px", fontWeight: 400, color: "#64748b" }}>
                  Purchase cost of items sold
                </div>
              </div>
              <span className={totalCOGS > 0 ? "text-rose" : ""}>
                {totalCOGS > 0 ? `-${currency}${totalCOGS.toLocaleString("en-IN")}` : `${currency}0`}
              </span>
            </div>

            <div className="pl-divider-bold"></div>

            <div className="pl-line-item result-row">
              <div>
                <div>Gross Profit</div>
                <div style={{ fontSize: "12px", fontWeight: 400, color: "#64748b" }}>
                  Total Sales minus Product Cost
                </div>
              </div>
              <span className="text-success">{currency}{grossProfit.toLocaleString("en-IN")}</span>
            </div>

            <div className="pl-divider-bold"></div>

            <div className="pl-line-item major-row">
              <div>
                <div>Store Expenses</div>
                <div style={{ fontSize: "12px", fontWeight: 400, color: "#64748b" }}>
                  Rent, salaries, electricity &amp; other bills
                </div>
              </div>
              <span className={totalOperatingExpenses > 0 ? "text-rose" : ""}>
                {totalOperatingExpenses > 0
                  ? `-${currency}${totalOperatingExpenses.toLocaleString("en-IN")}`
                  : `${currency}0`}
              </span>
            </div>

            {expenses.map((e) => (
              <div key={e.id} className="pl-sub-line">
                <span>• {e.category} ({e.description || e.paidTo})</span>
                <span>{currency}{e.amount?.toLocaleString("en-IN")}</span>
              </div>
            ))}

            <div className="pl-divider-bold"></div>

            <div className="pl-line-item net-result-row">
              <div>
                <div>Net Profit</div>
                <div style={{ fontSize: "12px", fontWeight: 400, color: "#64748b" }}>
                  Final take-home profit after all expenses
                </div>
              </div>
              <span className={netProfit >= 0 ? "text-emerald" : "text-rose"}>
                {currency}{netProfit.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. INVENTORY VALUATION */}
      {activeReportTab === "VALUATION" && (
        <div className="report-content-card retail-card">
          <div className="rep-card-header">
            <div>
              <h2 className="rep-title">Inventory Asset Valuation</h2>
              <span className="rep-period">Current Stock Asset Value at Cost vs Retail Potential</span>
            </div>
          </div>

          <div className="valuation-kpi-grid">
            <div className="val-kpi-card">
              <span className="val-lbl">Total Stock Asset Value (Cost)</span>
              <span className="val-num text-indigo">{currency}{totalAssetValueAtCost.toLocaleString("en-IN")}</span>
              <span className="val-sub">Actual capital tied up in inventory</span>
            </div>
            <div className="val-kpi-card">
              <span className="val-lbl">Total Retail Value (Selling)</span>
              <span className="val-num text-success">{currency}{totalAssetValueAtRetail.toLocaleString("en-IN")}</span>
              <span className="val-sub">Expected revenue upon full stock clearance</span>
            </div>
            <div className="val-kpi-card">
              <span className="val-lbl">Potential Gross Margin</span>
              <span className="val-num text-emerald">{currency}{potentialInventoryProfit.toLocaleString("en-IN")}</span>
              <span className="val-sub">
                {totalAssetValueAtRetail > 0
                  ? Math.round((potentialInventoryProfit / totalAssetValueAtRetail) * 100)
                  : 0}% potential profit margin
              </span>
            </div>
          </div>

          {/* Breakdown Table */}
          <div className="retail-table-wrapper" style={{ marginTop: "20px" }}>
            <table className="retail-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th style={{ textAlign: "center" }}>Stock</th>
                  <th style={{ textAlign: "right" }}>Cost Price</th>
                  <th style={{ textAlign: "right" }}>Total Cost Asset</th>
                  <th style={{ textAlign: "right" }}>Retail Price</th>
                  <th style={{ textAlign: "right" }}>Total Retail Value</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.name}</strong></td>
                    <td>{categories.find((c) => c.id === p.category)?.name || "General"}</td>
                    <td style={{ textAlign: "center" }}>{p.stock} {p.unit}</td>
                    <td style={{ textAlign: "right" }}>{currency}{p.purchasePrice}</td>
                    <td style={{ textAlign: "right" }}>
                      <strong>{currency}{(p.stock * p.purchasePrice).toLocaleString("en-IN")}</strong>
                    </td>
                    <td style={{ textAlign: "right" }}>{currency}{p.sellingPrice}</td>
                    <td style={{ textAlign: "right" }}>
                      <strong style={{ color: "#4F46E5" }}>
                        {currency}{(p.stock * p.sellingPrice).toLocaleString("en-IN")}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. SALES & PAYMENT MODES */}
      {activeReportTab === "SALES" && (
        <div className="report-content-card retail-card">
          <div className="rep-card-header">
            <div>
              <h2 className="rep-title">Sales Revenue & Tender Method Analysis</h2>
              <span className="rep-period">Breakdown by cash, UPI, cards, and customer credit</span>
            </div>
          </div>

          <div className="payment-breakdown-grid">
            <div className="pay-kpi-card">
              <span className="pay-icon">📱</span>
              <span className="pay-lbl">UPI Payments</span>
              <span className="pay-amt">{currency}{paymentBreakdown.UPI.toLocaleString("en-IN")}</span>
              <span className="pay-pct">
                {totalRevenue > 0 ? Math.round((paymentBreakdown.UPI / totalRevenue) * 100) : 0}% of revenue
              </span>
            </div>

            <div className="pay-kpi-card">
              <span className="pay-icon">💵</span>
              <span className="pay-lbl">Cash Tendered</span>
              <span className="pay-amt">{currency}{paymentBreakdown.CASH.toLocaleString("en-IN")}</span>
              <span className="pay-pct">
                {totalRevenue > 0 ? Math.round((paymentBreakdown.CASH / totalRevenue) * 100) : 0}% of revenue
              </span>
            </div>

            <div className="pay-kpi-card">
              <span className="pay-icon">💳</span>
              <span className="pay-lbl">Card Swipes</span>
              <span className="pay-amt">{currency}{paymentBreakdown.CARD.toLocaleString("en-IN")}</span>
              <span className="pay-pct">
                {totalRevenue > 0 ? Math.round((paymentBreakdown.CARD / totalRevenue) * 100) : 0}% of revenue
              </span>
            </div>

            <div className="pay-kpi-card">
              <span className="pay-icon">📒</span>
              <span className="pay-lbl">Udhar / Credit</span>
              <span className="pay-amt">{currency}{paymentBreakdown.CREDIT.toLocaleString("en-IN")}</span>
              <span className="pay-pct">
                {totalRevenue > 0 ? Math.round((paymentBreakdown.CREDIT / totalRevenue) * 100) : 0}% of revenue
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 4. GST / TAX REPORT */}
      {activeReportTab === "GST" && (
        <div className="report-content-card retail-card">
          <div className="rep-card-header">
            <div>
              <h2 className="rep-title">GST & Tax Summary Sheet</h2>
              <span className="rep-period">Store GSTIN: {storeState.settings?.gstin}</span>
            </div>
          </div>

          <div className="valuation-kpi-grid">
            <div className="val-kpi-card">
              <span className="val-lbl">Total Taxable Sales</span>
              <span className="val-num">{currency}{(totalRevenue - totalTaxCollected).toLocaleString("en-IN")}</span>
            </div>
            <div className="val-kpi-card">
              <span className="val-lbl">Total Output GST Collected</span>
              <span className="val-num text-indigo">{currency}{totalTaxCollected.toLocaleString("en-IN")}</span>
            </div>
            <div className="val-kpi-card">
              <span className="val-lbl">CGST (50%) / SGST (50%)</span>
              <span className="val-num text-success">
                {currency}{(totalTaxCollected / 2).toLocaleString("en-IN")} each
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 5. PRODUCT VELOCITY & DEAD STOCK */}
      {activeReportTab === "VELOCITY" && (
        <div className="report-content-card retail-card">
          <div className="rep-card-header">
            <div>
              <h2 className="rep-title">Product Velocity & Slow Moving Inventory</h2>
              <span className="rep-period">Identify best sellers vs capital trapped in dead stock</span>
            </div>
          </div>

          <div className="retail-table-wrapper" style={{ marginTop: "16px" }}>
            <table className="retail-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Current Stock</th>
                  <th>Avg Daily Sales</th>
                  <th>Days of Inventory Remaining</th>
                  <th>Velocity Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const daily = p.avgDailySales || 5;
                  const daysRemaining = Math.round(p.stock / daily);
                  const isFast = daysRemaining <= 3;
                  const isDead = p.stock > 30 && daysRemaining > 30;

                  return (
                    <tr key={p.id}>
                      <td><strong>{p.name}</strong></td>
                      <td>{categories.find((c) => c.id === p.category)?.name || "General"}</td>
                      <td>{p.stock} {p.unit}</td>
                      <td>{daily} units/day</td>
                      <td>
                        <strong>{daysRemaining} days remaining</strong>
                      </td>
                      <td>
                        <span
                          className={`badge-pill ${
                            isFast
                              ? "badge-low-stock"
                              : isDead
                              ? "badge-out-of-stock"
                              : "badge-in-stock"
                          }`}
                        >
                          ● {isFast ? "High Velocity (Restock Soon)" : isDead ? "Slow / Dead Stock" : "Healthy Velocity"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style jsx>{`
        .reports-page {
          display: flex;
          flex-direction: column;
        }

        .reports-nav-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 6px;
          margin-bottom: 16px;
        }

        .rep-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s;
        }

        .rep-tab:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .rep-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .report-content-card {
          padding: 24px;
        }

        .rep-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .rep-title {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .rep-period {
          font-size: 12px;
          color: #64748b;
        }

        .margin-badge {
          font-size: 12px;
          font-weight: 800;
          padding: 4px 10px;
        }

        .pl-table-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .pl-line-item {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
        }

        .major-row {
          font-weight: 700;
          color: #0f172a;
        }

        .pl-sub-line {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #64748b;
          padding-left: 14px;
        }

        .pl-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 6px 0;
        }

        .pl-divider-bold {
          height: 2px;
          background: #cbd5e1;
          margin: 8px 0;
        }

        .result-row {
          font-size: 16px;
          font-weight: 800;
        }

        .net-result-row {
          font-size: 18px;
          font-weight: 800;
          padding: 6px 0;
        }

        .text-success { color: #10b981; }
        .text-rose { color: #ef4444; }
        .text-emerald { color: #047857; }
        .text-indigo { color: #4f46e5; }

        .valuation-kpi-grid, .payment-breakdown-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .val-kpi-card, .pay-kpi-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .val-lbl, .pay-lbl {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .val-num, .pay-amt {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .val-sub, .pay-pct {
          font-size: 11px;
          color: #64748b;
        }

        .pay-icon {
          font-size: 24px;
        }

        /* Dark Mode Overrides */
        :global([data-theme="dark"]) .report-content-card {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .rep-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .rep-period {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .pl-table-box,
        :global([data-theme="dark"]) .val-kpi-card,
        :global([data-theme="dark"]) .pay-kpi-card {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .major-row {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .pl-sub-line {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .pl-divider {
          background: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .pl-divider-bold {
          background: rgba(255, 255, 255, 0.15) !important;
        }

        :global([data-theme="dark"]) .val-num,
        :global([data-theme="dark"]) .pay-amt {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .val-lbl,
        :global([data-theme="dark"]) .pay-lbl,
        :global([data-theme="dark"]) .val-sub,
        :global([data-theme="dark"]) .pay-pct {
          color: #94a3b8 !important;
        }
      `}</style>
    </div>
  );
}
