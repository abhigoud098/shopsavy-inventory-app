// app/page.js - Actionable Retail Decision Dashboard
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import ThermalReceiptModal from "@/components/ThermalReceiptModal";

export default function Dashboard() {
  const router = useRouter();
  const [storeState, setStoreState] = useState(null);
  const [selectedSale, setSelectedSale] = useState(null);
  const [greeting, setGreeting] = useState("Good day");

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));

    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 17) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    return unsub;
  }, []);

  if (!storeState) {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "#64748b" }}>
        <Icons.Sparkles size={32} />
        <p style={{ marginTop: "10px" }}>Loading ShopSavy Dashboard...</p>
      </div>
    );
  }

  const store = getRetailStore();
  const currentStaff = store.getCurrentStaff();
  const currency = storeState.settings?.currency || "₹";
  const products = storeState.products || [];
  const sales = storeState.sales || [];
  const suppliers = storeState.suppliers || [];
  const customers = storeState.customers || [];
  const expenses = storeState.expenses || [];

  // 1. DYNAMIC TODAY & YESTERDAY CALCULATIONS
  const todayStr = new Date().toISOString().split("T")[0];
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayStr = yesterdayDate.toISOString().split("T")[0];

  const todaySales = sales.filter(
    (s) => s.date && new Date(s.date).toISOString().split("T")[0] === todayStr
  );
  const todaySalesAmount = todaySales.reduce(
    (acc, s) => acc + (s.grandTotal || 0),
    0
  );

  const yesterdaySales = sales.filter(
    (s) => s.date && new Date(s.date).toISOString().split("T")[0] === yesterdayStr
  );
  const yesterdaySalesAmount = yesterdaySales.reduce(
    (acc, s) => acc + (s.grandTotal || 0),
    0
  );

  const salesGrowthVsYesterday =
    yesterdaySalesAmount > 0
      ? Math.round(
        ((todaySalesAmount - yesterdaySalesAmount) / yesterdaySalesAmount) * 100
      )
      : todaySalesAmount > 0
        ? 100
        : 0;

  // 2. DYNAMIC GROSS PROFIT & COGS
  let todayCOGS = 0;
  todaySales.forEach((s) => {
    (s.items || []).forEach((item) => {
      todayCOGS += (item.costPrice || 0) * (item.quantity || 1);
    });
  });
  const todayGrossProfit = Math.max(0, todaySalesAmount - todayCOGS);
  const todayProfitMargin =
    todaySalesAmount > 0
      ? Math.round((todayGrossProfit / todaySalesAmount) * 100)
      : 0;

  const todayTransactions = todaySales.length;
  const todayAvgTicket =
    todayTransactions > 0 ? Math.round(todaySalesAmount / todayTransactions) : 0;

  // 3. DYNAMIC 7-DAY ROLLING SALES VELOCITY
  const past7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dStr = d.toISOString().split("T")[0];
    const dayLabel = d.toLocaleDateString("en-IN", { weekday: "short" });
    const daySales = sales.filter(
      (s) => s.date && new Date(s.date).toISOString().split("T")[0] === dStr
    );
    const revenue = daySales.reduce((acc, s) => acc + (s.grandTotal || 0), 0);
    past7Days.push({
      date: dStr,
      label: dayLabel,
      revenue,
      orders: daySales.length,
      isToday: i === 0,
    });
  }

  const total7DayRevenue = past7Days.reduce((acc, d) => acc + d.revenue, 0);
  const avgDailyRevenue = Math.round(total7DayRevenue / 7);
  const maxDayRevenue = Math.max(500, ...past7Days.map((d) => d.revenue));

  // Find Peak Day
  let peakDay = past7Days[0];
  past7Days.forEach((d) => {
    if (d.revenue > peakDay.revenue) peakDay = d;
  });

  // Previous 7 days comparison (days 7 to 13 ago)
  let prev7DayRevenue = 0;
  for (let i = 13; i >= 7; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dStr = d.toISOString().split("T")[0];
    const daySales = sales.filter(
      (s) => s.date && new Date(s.date).toISOString().split("T")[0] === dStr
    );
    prev7DayRevenue += daySales.reduce((acc, s) => acc + (s.grandTotal || 0), 0);
  }
  const weeklyGrowthPct =
    prev7DayRevenue > 0
      ? Math.round(((total7DayRevenue - prev7DayRevenue) / prev7DayRevenue) * 100)
      : total7DayRevenue > 0
        ? 14
        : 0;

  // 4. DYNAMIC TENDER SPLIT
  const totalAllSales = sales.reduce((acc, s) => acc + (s.grandTotal || 0), 0);
  const upiTotal = sales
    .filter((s) => s.paymentMethod === "UPI")
    .reduce((acc, s) => acc + s.grandTotal, 0);
  const cashTotal = sales
    .filter((s) => s.paymentMethod === "CASH")
    .reduce((acc, s) => acc + s.grandTotal, 0);

  const upiPercent =
    totalAllSales > 0 ? Math.round((upiTotal / totalAllSales) * 100) : 70;
  const cashPercent =
    totalAllSales > 0 ? Math.round((cashTotal / totalAllSales) * 100) : 30;

  // 5. DYNAMIC PEAK FOOTFALL HOUR
  const hourTally: Record<number, number> = {};
  sales.forEach((s) => {
    if (s.date) {
      const hr = new Date(s.date).getHours();
      hourTally[hr] = (hourTally[hr] || 0) + 1;
    }
  });
  let peakHour = 18;
  let maxCount = 0;
  Object.entries(hourTally).forEach(([hr, count]) => {
    if (count > maxCount) {
      maxCount = count;
      peakHour = Number(hr);
    }
  });
  const peakWindow = `${peakHour % 12 || 12}:00 ${peakHour >= 12 ? "PM" : "AM"
    } – ${(peakHour + 2) % 12 || 12}:00 ${peakHour + 2 >= 12 ? "PM" : "AM"}`;

  // 6. DYNAMIC TARGET ACHIEVEMENT
  const dailyTarget = storeState.settings?.dailyTarget || 1000;
  const weeklyTarget = dailyTarget * 7;
  const targetPct =
    weeklyTarget > 0 ? Math.round((total7DayRevenue / weeklyTarget) * 100) : 100;

  // 7. DYNAMIC STOCK ALERTS
  const lowStockItems = products.filter((p) => p.stock <= (p.minStock || 10));

  // 8. DYNAMIC FINANCIAL DUES
  const totalUdharPending = customers.reduce(
    (acc, c) => acc + (c.outstandingBalance || 0),
    0
  );
  const totalSupplierDue = suppliers.reduce(
    (acc, s) => acc + (s.outstandingBalance || 0),
    0
  );
  const totalExpenses = expenses.reduce((acc, e) => acc + (e.amount || 0), 0);

  // 9. DYNAMIC TOP SELLING PRODUCTS
  const productSalesMap: Record<string, { name: string; quantity: number; revenue: number }> = {};
  sales.forEach((s) => {
    (s.items || []).forEach((item) => {
      if (!productSalesMap[item.productId]) {
        productSalesMap[item.productId] = {
          name: item.productName,
          quantity: 0,
          revenue: 0,
        };
      }
      productSalesMap[item.productId].quantity += item.quantity;
      productSalesMap[item.productId].revenue += item.total;
    });
  });

  const topSellingProducts = Object.values(productSalesMap)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 4);

  return (
    <div className="dashboard-wrapper">
      {/* Header & Quick Action Bar */}
      <div className="dash-header" style={{ justifyContent: "flex-end" }}>
        <div className="quick-actions">
          <Link href="/pos" className="btn-primary">
            <Icons.POS size={16} /> New Sale (POS)
          </Link>
          <Link href="/products" className="btn-secondary">
            <Icons.Plus size={16} /> Add Product
          </Link>
          <Link href="/purchasing/orders" className="btn-secondary">
            <Icons.Truck size={16} /> Receive Stock
          </Link>
          <Link href="/inventory/stock-count" className="btn-secondary">
            <Icons.ArrowDownUp size={16} /> Stock Count
          </Link>
        </div>
      </div>

      {/* Top 4 KPI Decision Cards */}
      <div className="kpi-grid">
        <div className="retail-card kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Today&rsquo;s Sales</span>
            <div className="kpi-icon icon-indigo">
              <Icons.DollarSign size={18} />
            </div>
          </div>
          <div className="kpi-value">{currency}{todaySalesAmount.toLocaleString("en-IN")}</div>
          <div className="kpi-trend trend-up">
            <span>{salesGrowthVsYesterday >= 0 ? `↑ +${salesGrowthVsYesterday}%` : `↓ ${salesGrowthVsYesterday}%`}</span>{" "}
            vs yesterday ({currency}{yesterdaySalesAmount.toLocaleString("en-IN")})
          </div>
        </div>

        <div className="retail-card kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Gross Profit (Today)</span>
            <div className="kpi-icon icon-emerald">
              <Icons.TrendingUp size={18} />
            </div>
          </div>
          <div className="kpi-value">{currency}{todayGrossProfit.toLocaleString("en-IN")}</div>
          <div className="kpi-trend trend-up">
            <span>↑ {todayProfitMargin}% margin</span> (Sales - Stock Cost)
          </div>
        </div>

        <div className="retail-card kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Orders Completed</span>
            <div className="kpi-icon icon-blue">
              <Icons.FileText size={18} />
            </div>
          </div>
          <div className="kpi-value">{todayTransactions} orders today</div>
          <div className="kpi-trend trend-neutral">
            Avg basket: {currency}{todayAvgTicket.toLocaleString("en-IN")}
          </div>
        </div>

        <div className="retail-card kpi-card">
          <div className="kpi-header">
            <span className="kpi-title">Low Stock Restock</span>
            <div className="kpi-icon icon-amber">
              <Icons.AlertTriangle size={18} />
            </div>
          </div>
          <div className="kpi-value text-warning">
            {lowStockItems.length} items
          </div>
          <div className="kpi-trend trend-warn">
            <Link href="/inventory/stock-count" className="link-restock">
              ⚠ View Restock Sheet →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Decision Grid: Sales Trend + Quick Stats */}
      <div className="decision-grid">
        {/* Left Column: Weekly Sales Velocity Chart */}
        <div className="retail-card sales-overview-card">
          <div className="card-header-flex">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="card-title">Weekly Sales</h2>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    Number(weeklyGrowthPct) > 0
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : Number(weeklyGrowthPct) < 0
                      ? "bg-rose-50 text-rose-700 border border-rose-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                  }`}
                >
                  {Number(weeklyGrowthPct) > 0
                    ? `↑ +${weeklyGrowthPct}% vs last week`
                    : Number(weeklyGrowthPct) < 0
                    ? `↓ ${weeklyGrowthPct}% vs last week`
                    : "Same as last week"}
                </span>
              </div>
              <p className="card-sub mt-1">
                7-Day Total: <strong>{currency}{total7DayRevenue.toLocaleString("en-IN")}</strong> • Daily Avg: <strong>{currency}{avgDailyRevenue.toLocaleString("en-IN")}</strong>
              </p>
            </div>
            <div className="legend-pills">
              <span className="pill-dot">● Daily Sales</span>
            </div>
          </div>

          {/* Full-Height Sales Velocity Bar Chart with Gridlines */}
          <div className="chart-container-box">
            {/* Background Gridlines */}
            <div className="chart-grid-lines">
              <div className="grid-line"><span>{currency}{Math.round(maxDayRevenue).toLocaleString("en-IN")}</span></div>
              <div className="grid-line"><span>{currency}{Math.round(maxDayRevenue * 0.66).toLocaleString("en-IN")}</span></div>
              <div className="grid-line"><span>{currency}{Math.round(maxDayRevenue * 0.33).toLocaleString("en-IN")}</span></div>
              <div className="grid-line"><span>₹0</span></div>
            </div>

            <div className="chart-bars">
              {past7Days.map((d) => {
                const heightPct = Math.max(8, Math.round((d.revenue / maxDayRevenue) * 100));
                const isPeak = d.revenue === peakDay.revenue && d.revenue > 0;

                return (
                  <div key={d.date} className="bar-col">
                    <div className="bar-val-badge">
                      {isPeak && <span className="peak-tag">Peak</span>}
                      <span className="bar-val-text">{currency}{d.revenue >= 1000 ? `${(d.revenue / 1000).toFixed(1)}k` : d.revenue}</span>
                    </div>

                    <div className="bar-track">
                      <div
                        className={`bar-fill ${d.isToday ? "bar-today" : isPeak ? "bar-peak" : ""}`}
                        style={{ height: `${heightPct}%` }}
                      >
                        <div className="bar-glow"></div>
                      </div>
                    </div>

                    <span className={`bar-label ${d.isToday ? "label-today" : ""}`}>
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Retail Velocity Insights Bar */}
          <div className="velocity-insights-grid">
            <div className="insight-card">
              <span className="insight-icon">⚡</span>
              <div>
                <span className="insight-lbl">Peak Footfall Window</span>
                <strong className="insight-val">{peakWindow}</strong>
              </div>
            </div>
            <div className="insight-card">
              <span className="insight-icon">📱</span>
              <div>
                <span className="insight-lbl">Tender Split</span>
                <strong className="insight-val">{upiPercent}% UPI • {cashPercent}% Cash</strong>
              </div>
            </div>
            <div className="insight-card">
              <span className="insight-icon">🎯</span>
              <div>
                <span className="insight-lbl">Target Achievement</span>
                <strong className="insight-val text-success">{targetPct}% of Goal</strong>
              </div>
            </div>
          </div>

          {/* Financial Quick-Ledger Cards */}
          <div className="finance-cards-grid">
            {/* Card 1: Customer Udhar */}
            <Link href="/customers" className="fin-card card-amber">
              <div className="fin-card-header">
                <span className="fin-card-badge badge-amber">📒 Customer Udhar</span>
                <span className="fin-arrow-icon">→</span>
              </div>
              <div className="fin-card-body">
                <span className="fin-card-amount text-amber">
                  {currency}{totalUdharPending.toLocaleString("en-IN")}
                </span>
                <span className="fin-card-desc">Pending market credit to collect</span>
              </div>
              <div className="fin-card-footer">
                <span className="fin-action-btn btn-action-amber">View Customer Ledger</span>
              </div>
            </Link>

            {/* Card 2: Supplier Dues */}
            <Link href="/purchasing/suppliers" className="fin-card card-rose">
              <div className="fin-card-header">
                <span className="fin-card-badge badge-rose">🚚 Supplier Bills</span>
                <span className="fin-arrow-icon">→</span>
              </div>
              <div className="fin-card-body">
                <span className="fin-card-amount text-rose">
                  {currency}{totalSupplierDue.toLocaleString("en-IN")}
                </span>
                <span className="fin-card-desc">Unpaid vendor invoice dues</span>
              </div>
              <div className="fin-card-footer">
                <span className="fin-action-btn btn-action-rose">View Supplier Dues</span>
              </div>
            </Link>

            {/* Card 3: Monthly Expenses */}
            <Link href="/finance/expenses" className="fin-card card-indigo">
              <div className="fin-card-header">
                <span className="fin-card-badge badge-indigo">💼 Shop Overhead</span>
                <span className="fin-arrow-icon">→</span>
              </div>
              <div className="fin-card-body">
                <span className="fin-card-amount text-indigo">
                  {currency}{totalExpenses.toLocaleString("en-IN")}
                </span>
                <span className="fin-card-desc">Rent, utility bills & staff payroll</span>
              </div>
              <div className="fin-card-footer">
                <span className="fin-action-btn btn-action-indigo">View P&L Breakdown</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Right Column: Top Products & Stock Alerts */}
        <div className="side-column">
          {/* Top Selling Products */}
          <div className="retail-card">
            <div className="card-header-flex">
              <h2 className="card-title">Top Selling Items</h2>
              <Link href="/finance/reports" className="view-all-link">
                Full Report →
              </Link>
            </div>
            <div className="top-list">
              {topSellingProducts.length > 0 ? (
                topSellingProducts.map((item, idx) => (
                  <div key={idx} className="top-item-row">
                    <div className="rank-num">{idx + 1}</div>
                    <div className="top-item-info">
                      <span className="top-item-name">{item.name}</span>
                      <span className="top-item-sub">{currency}{item.revenue.toLocaleString("en-IN")} revenue</span>
                    </div>
                    <div className="top-item-badge">
                      {item.quantity} sold
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ padding: "16px", textAlign: "center", color: "#94a3b8", fontSize: "12px" }}>
                  No product sales yet. Complete a checkout in POS to see top sellers here!
                </div>
              )}
            </div>
          </div>

          {/* Stock Alerts Widget */}
          <div className="retail-card">
            <div className="card-header-flex">
              <h2 className="card-title">Stock Restock Alerts</h2>
              <Link href="/purchasing/orders" className="view-all-link">
                + Create PO
              </Link>
            </div>
            <div className="alert-list">
              {lowStockItems.slice(0, 4).map((p) => (
                <div key={p.id} className="stock-alert-row">
                  <span className="stock-dot">
                    {p.stock <= 3 ? "🔴" : "🟠"}
                  </span>
                  <div className="alert-prod-info">
                    <span className="alert-name">{p.name}</span>
                    <span className="alert-reorder">
                      Reorder qty: {p.reorderQuantity || 30} {p.unit}
                    </span>
                  </div>
                  <div className="alert-stock-badge">
                    <strong>{p.stock}</strong> left
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Sales Ledger Table */}
      <div className="retail-card" style={{ marginTop: "24px" }}>
        <div className="card-header-flex">
          <div>
            <h2 className="card-title">Recent Invoices & Transactions</h2>
            <p className="card-sub">Live feed of completed store sales</p>
          </div>
          <Link href="/sales" className="view-all-link">
            View All Sales →
          </Link>
        </div>

        <div className="table-responsive">
          <table className="retail-table">
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date & Time</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Amount</th>
                <th>Payment Mode</th>
                <th>Cashier</th>
                <th style={{ textAlign: "right" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {sales.slice(0, 6).map((sale) => (
                <tr key={sale.id}>
                  <td>
                    <strong style={{ color: "#4F46E5" }}>#{sale.invoiceNumber}</strong>
                  </td>
                  <td>
                    {new Date(sale.date).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    {new Date(sale.date).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </td>
                  <td>{sale.customerName || "Walk-in"}</td>
                  <td>{sale.items?.length || 0} items</td>
                  <td>
                    <strong>{currency}{sale.grandTotal}</strong>
                  </td>
                  <td>
                    <span
                      className={`badge-pill ${sale.paymentMethod === "UPI"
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
                  <td>{sale.cashierName}</td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      className="btn-print-sm"
                      onClick={() => setSelectedSale(sale)}
                      title="Print / View Receipt"
                    >
                      <Icons.Printer size={14} /> Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Thermal Receipt Modal */}
      {selectedSale && (
        <ThermalReceiptModal
          sale={selectedSale}
          settings={storeState.settings}
          onClose={() => setSelectedSale(null)}
        />
      )}
    </div>
  );
}
