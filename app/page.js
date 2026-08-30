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
  const hourTally = {};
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
  const peakWindow = `${peakHour % 12 || 12}:00 ${
    peakHour >= 12 ? "PM" : "AM"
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
  const productSalesMap = {};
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
      <div className="dash-header">
        <div>
          <h1 className="dash-greeting">
            {greeting}, {currentStaff?.name?.split(" ")[0]} 👋
          </h1>
          <p className="dash-sub">Here&rsquo;s what&rsquo;s happening in your shop today.</p>
        </div>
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
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <h2 className="card-title">Weekly Sales Velocity</h2>
                <span className="velocity-growth-tag">
                  {weeklyGrowthPct >= 0 ? `↑ +${weeklyGrowthPct}%` : `↓ ${weeklyGrowthPct}%`} vs prev week
                </span>
              </div>
              <p className="card-sub">
                Total 7-day revenue: <strong>{currency}{total7DayRevenue.toLocaleString("en-IN")}</strong> • Avg: <strong>{currency}{avgDailyRevenue.toLocaleString("en-IN")} / day</strong>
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

      <style jsx>{`
        .dashboard-wrapper {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .dash-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
        }

        @media (max-width: 640px) {
          .dash-header {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }
          .dash-greeting {
            font-size: 20px !important;
          }
        }

        .dash-greeting {
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.5px;
        }

        .dash-sub {
          font-size: 13px;
          color: #64748b;
          margin-top: 2px;
        }

        .quick-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        @media (max-width: 640px) {
          .quick-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            width: 100%;
            gap: 8px;
          }
          .quick-actions > * {
            width: 100%;
            justify-content: center;
            font-size: 12px;
            padding: 8px 10px;
          }
        }

        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        @media (max-width: 640px) {
          .kpi-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }
          .kpi-card {
            padding: 12px 10px !important;
          }
          .kpi-value {
            font-size: 17px !important;
          }
          .kpi-trend {
            font-size: 11px !important;
          }
        }

        .kpi-card {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .kpi-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .kpi-title {
          font-size: 12px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .kpi-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-indigo { background: #eef2ff; color: #4f46e5; }
        .icon-emerald { background: #ecfdf5; color: #10b981; }
        .icon-blue { background: #eff6ff; color: #3b82f6; }
        .icon-amber { background: #fffbeb; color: #f59e0b; }

        .kpi-value {
          font-size: 26px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.5px;
        }

        .kpi-trend {
          font-size: 12px;
          color: #64748b;
        }

        .trend-up {
          color: #059669;
          font-weight: 600;
        }

        .trend-warn {
          color: #b45309;
        }

        .link-restock {
          color: #b45309;
          font-weight: 700;
          text-decoration: none;
        }

        .decision-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 20px;
        }

        @media (max-width: 1024px) {
          .decision-grid {
            grid-template-columns: 1fr;
          }
        }

        .card-header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .card-title {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
        }

        .card-sub {
          font-size: 12px;
          color: #64748b;
        }

        .sales-overview-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        .velocity-growth-tag {
          background: #ecfdf5;
          color: #059669;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 6px;
          border: 1px solid #a7f3d0;
        }

        .legend-pills {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 11px;
          font-weight: 600;
        }

        .pill-dot { color: #4f46e5; }
        .pill-dot-target { color: #94a3b8; }

        .chart-container-box {
          position: relative;
          height: 250px;
          margin-top: 8px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .chart-grid-lines {
          position: absolute;
          top: 10px;
          left: 0;
          right: 0;
          bottom: 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          pointer-events: none;
          z-index: 1;
        }

        .grid-line {
          border-bottom: 1px dashed #e2e8f0;
          width: 100%;
          position: relative;
        }

        .grid-line span {
          position: absolute;
          right: 0;
          top: -14px;
          font-size: 10px;
          color: #94a3b8;
          font-weight: 600;
        }

        .chart-bars {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 210px;
          gap: 12px;
          position: relative;
          z-index: 2;
          padding: 0 10px;
        }

        @media (max-width: 640px) {
          .chart-bars {
            gap: 5px;
            padding: 0 4px;
          }
          .bar-val-text {
            font-size: 9px !important;
          }
          .peak-tag {
            font-size: 8px !important;
            padding: 1px 3px !important;
          }
          .card-header-flex {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 8px;
          }
        }

        .bar-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          justify-content: flex-end;
          cursor: pointer;
          transition: transform 0.15s;
        }

        .bar-col:hover {
          transform: translateY(-3px);
        }

        .bar-val-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          margin-bottom: 6px;
        }

        .peak-tag {
          background: #fef3c7;
          color: #b45309;
          font-size: 9px;
          font-weight: 800;
          padding: 1px 5px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .bar-val-text {
          font-size: 11px;
          font-weight: 700;
          color: #475569;
        }

        .bar-track {
          width: 100%;
          max-width: 44px;
          height: 165px;
          background: rgba(241, 245, 249, 0.85);
          border-radius: 8px 8px 0 0;
          display: flex;
          align-items: flex-end;
          overflow: hidden;
          box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.04);
        }

        .bar-fill {
          width: 100%;
          background: linear-gradient(180deg, #6366f1 0%, #4f46e5 100%);
          border-radius: 8px 8px 0 0;
          transition: height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .bar-peak {
          background: linear-gradient(180deg, #8b5cf6 0%, #6d28d9 100%);
          box-shadow: 0 0 12px rgba(139, 92, 246, 0.35);
        }

        .bar-today {
          background: linear-gradient(180deg, #06b6d4 0%, #0284c7 100%);
          box-shadow: 0 0 12px rgba(6, 182, 212, 0.35);
        }

        .bar-label {
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
          margin-top: 8px;
        }

        .label-today {
          color: #0284c7;
          font-weight: 800;
        }

        .velocity-insights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 10px 14px;
          margin-top: 14px;
        }

        @media (max-width: 768px) {
          .velocity-insights-grid {
            grid-template-columns: 1fr;
          }
        }

        .insight-card {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .insight-icon {
          font-size: 18px;
        }

        .insight-lbl {
          font-size: 10px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          display: block;
        }

        .insight-val {
          font-size: 12px;
          color: #0f172a;
          font-weight: 800;
        }

        .finance-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 14px;
        }

        @media (max-width: 768px) {
          .finance-cards-grid {
            grid-template-columns: 1fr;
          }
        }

        .fin-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-radius: 10px;
          padding: 12px 14px;
          text-decoration: none !important;
          color: inherit !important;
          transition: all 0.15s ease-in-out;
          cursor: pointer;
        }

        .fin-card:hover {
          transform: translateY(-2px);
        }

        .card-amber {
          background: #fffdf5;
          border: 1px solid #fde68a;
        }
        .card-amber:hover {
          background: #fef9c3;
          border-color: #f59e0b;
          box-shadow: 0 4px 12px rgba(245, 158, 11, 0.15);
        }

        .card-rose {
          background: #fff8f8;
          border: 1px solid #fecdd3;
        }
        .card-rose:hover {
          background: #ffe4e6;
          border-color: #f43f5e;
          box-shadow: 0 4px 12px rgba(244, 63, 94, 0.15);
        }

        .card-indigo {
          background: #f8faff;
          border: 1px solid #c7d2fe;
        }
        .card-indigo:hover {
          background: #eef2ff;
          border-color: #6366f1;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
        }

        .fin-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
        }

        .fin-card-badge {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 6px;
        }

        .badge-amber {
          background: #fef3c7;
          color: #92400e;
        }

        .badge-rose {
          background: #ffe4e6;
          color: #9f1239;
        }

        .badge-indigo {
          background: #e0e7ff;
          color: #3730a3;
        }

        .fin-arrow-icon {
          font-size: 13px;
          font-weight: 800;
          color: #94a3b8;
          transition: transform 0.15s;
        }

        .fin-card:hover .fin-arrow-icon {
          transform: translateX(3px);
          color: #0f172a;
        }

        .fin-card-body {
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin-bottom: 10px;
        }

        .fin-card-amount {
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .fin-card-desc {
          font-size: 11px;
          color: #64748b;
        }

        .fin-card-footer {
          margin-top: auto;
        }

        .fin-action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          font-size: 10px;
          font-weight: 700;
          padding: 5px 8px;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.3px;
        }

        .btn-action-amber {
          background: #fef3c7;
          color: #92400e;
        }

        .btn-action-rose {
          background: #ffe4e6;
          color: #9f1239;
        }

        .btn-action-indigo {
          background: #e0e7ff;
          color: #3730a3;
        }

        .text-amber { color: #d97706; }
        .text-rose { color: #e11d48; }
        .text-indigo { color: #4f46e5; }

        .side-column {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .top-list, .alert-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .top-item-row, .stock-alert-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px;
          border-radius: 8px;
          background: #f8fafc;
          border: 1px solid #f1f5f9;
        }

        .rank-num {
          width: 22px;
          height: 22px;
          border-radius: 11px;
          background: #e2e8f0;
          color: #334155;
          font-size: 11px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 8px;
        }

        .top-item-info, .alert-prod-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .top-item-name, .alert-name {
          font-size: 12px;
          font-weight: 600;
          color: #1e293b;
        }

        .top-item-sub, .alert-reorder {
          font-size: 11px;
          color: #64748b;
        }

        .top-item-badge {
          font-size: 11px;
          font-weight: 700;
          color: #4f46e5;
          background: #eef2ff;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .stock-dot {
          font-size: 12px;
          margin-right: 8px;
        }

        .alert-stock-badge {
          font-size: 11px;
          color: #b45309;
          background: #fef3c7;
          padding: 3px 8px;
          border-radius: 6px;
        }

        .table-responsive {
          overflow-x: auto;
        }

        .view-all-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #f1f5f9;
          color: #334155 !important;
          border: 1px solid #e2e8f0;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none !important;
          transition: all 0.15s ease-in-out;
          cursor: pointer;
        }

        .view-all-link:hover {
          background: #4f46e5;
          color: #ffffff !important;
          border-color: #4f46e5;
          box-shadow: 0 2px 6px rgba(79, 70, 229, 0.25);
          transform: translateY(-1px);
        }

        .link-restock {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #fef3c7;
          color: #92400e !important;
          border: 1px solid #fde68a;
          padding: 4px 9px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none !important;
          transition: all 0.15s ease;
        }

        .link-restock:hover {
          background: #fde68a;
          border-color: #f59e0b;
          transform: translateY(-1px);
        }

        .btn-print-sm {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 5px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-print-sm:hover {
          background: #f1f5f9;
          border-color: #94a3b8;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .dash-greeting,
        :global([data-theme="dark"]) .card-title,
        :global([data-theme="dark"]) .kpi-value {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .top-item-row,
        :global([data-theme="dark"]) .stock-alert-row {
          background: #1e293b;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .top-item-name,
        :global([data-theme="dark"]) .alert-name {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .rank-num {
          background: #334155;
          color: #e2e8f0;
        }

        :global([data-theme="dark"]) .velocity-insights-grid {
          background: #1e293b;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .insight-val {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .bar-track {
          background: rgba(30, 41, 59, 0.8);
        }

        :global([data-theme="dark"]) .bar-val-text {
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .btn-print-sm {
          background: #1e293b;
          border-color: #374151;
          color: #e2e8f0;
        }

        :global([data-theme="dark"]) .btn-print-sm:hover {
          background: #334155;
        }

        :global([data-theme="dark"]) .card-amber {
          background: #1f1b0e;
          border-color: #78350f;
        }

        :global([data-theme="dark"]) .card-rose {
          background: #230f14;
          border-color: #881337;
        }

        :global([data-theme="dark"]) .card-indigo {
          background: #13142e;
          border-color: #312e81;
        }
      `}</style>
    </div>
  );
}
