// components/MobileNav/MobileNav.js
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icons from "@/components/Icons";

export default function MobileNav() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", icon: <Icons.Dashboard size={20} /> },
    { href: "/products", label: "Products", icon: <Icons.Package size={20} /> },
    { href: "/pos", label: "POS", icon: <Icons.POS size={24} />, isCenter: true },
    { href: "/sales", label: "Sales", icon: <Icons.FileText size={20} /> },
  ];

  return (
    <>
      <nav className="mobile-bottom-nav">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`center-pos-btn ${isActive ? "active" : ""}`}
              >
                <div className="center-icon-circle">
                  {item.icon}
                </div>
                <span className="pos-label">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-tab ${isActive ? "active" : ""}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}

        {/* More Drawer Button */}
        <button
          className={`nav-tab ${drawerOpen ? "active" : ""}`}
          onClick={() => setDrawerOpen(!drawerOpen)}
        >
          <Icons.Menu size={20} />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {drawerOpen && (
        <div className="drawer-overlay" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <span className="drawer-title">ShopSavy Menu</span>
              <button className="btn-close" onClick={() => setDrawerOpen(false)}>
                <Icons.X size={20} />
              </button>
            </div>
            <div className="drawer-grid">
              <Link href="/customers" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.Users size={20} color="#EC4899" />
                <span>Customers & Udhar</span>
              </Link>
              <Link href="/purchasing/suppliers" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.Store size={20} color="#3B82F6" />
                <span>Suppliers</span>
              </Link>
              <Link href="/purchasing/orders" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.ShoppingCart size={20} color="#10B981" />
                <span>Purchase Orders</span>
              </Link>
              <Link href="/inventory/ledger" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.Layers size={20} color="#F59E0B" />
                <span>Stock Ledger</span>
              </Link>
              <Link href="/inventory/stock-count" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.ArrowDownUp size={20} color="#8B5CF6" />
                <span>Stock Counts</span>
              </Link>
              <Link href="/inventory/batches" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.Clock size={20} color="#06B6D4" />
                <span>Batches & Expiry</span>
              </Link>
              <Link href="/finance/expenses" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.DollarSign size={20} color="#EF4444" />
                <span>Expenses</span>
              </Link>
              <Link href="/finance/reports" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.TrendingUp size={20} color="#10B981" />
                <span>Reports</span>
              </Link>
              <Link href="/manage/settings" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.Settings size={20} color="#475569" />
                <span>Settings</span>
              </Link>
              <Link href="/guide" onClick={() => setDrawerOpen(false)} className="drawer-link">
                <Icons.Sparkles size={20} color="#6366F1" />
                <span>User Guide</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .mobile-bottom-nav {
          display: none;
        }

        @media (max-width: 900px) {
          .mobile-bottom-nav {
            display: flex;
            align-items: center;
            justify-content: space-around;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 62px;
            background: #ffffff;
            border-top: 1px solid #e2e8f0;
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
            z-index: 90;
            padding: 0 6px;
          }

          .nav-tab {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 3px;
            background: transparent;
            border: none;
            color: #64748b;
            font-size: 10px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            padding: 6px 12px;
            border-radius: 8px;
            transition: all 0.15s;
          }

          .nav-tab.active {
            color: #4f46e5;
          }

          .center-pos-btn {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-decoration: none;
            margin-top: -20px;
          }

          .center-icon-circle {
            width: 48px;
            height: 48px;
            border-radius: 24px;
            background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
            border: 3px solid #ffffff;
          }

          .pos-label {
            font-size: 10px;
            font-weight: 700;
            color: #4f46e5;
            margin-top: 2px;
          }

          .drawer-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(15, 23, 42, 0.6);
            backdrop-filter: blur(4px);
            z-index: 999;
            display: flex;
            align-items: flex-end;
          }

          .drawer-sheet {
            background: #ffffff;
            width: 100%;
            border-top-left-radius: 20px;
            border-top-right-radius: 20px;
            padding: 20px 16px 30px;
            box-shadow: 0 -10px 25px rgba(0, 0, 0, 0.15);
            max-height: 80vh;
            overflow-y: auto;
          }

          .drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
            padding-bottom: 10px;
            border-bottom: 1px solid #f1f5f9;
          }

          .drawer-title {
            font-size: 16px;
            font-weight: 700;
            color: #0f172a;
          }

          .btn-close {
            background: transparent;
            border: none;
            color: #64748b;
            cursor: pointer;
          }

          .drawer-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .drawer-link {
            display: flex;
            align-items: center;
            gap: 10px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            padding: 12px;
            border-radius: 10px;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
            color: #1e293b;
          }

          .drawer-link:active {
            background: #e2e8f0;
          }

          :global([data-theme="dark"]) .mobile-bottom-nav {
            background: #111827;
            border-top-color: #1f2937;
          }

          :global([data-theme="dark"]) .nav-tab {
            color: #94a3b8;
          }

          :global([data-theme="dark"]) .nav-tab.active {
            color: #818cf8;
          }

          :global([data-theme="dark"]) .center-icon-circle {
            border-color: #111827;
          }

          :global([data-theme="dark"]) .pos-label {
            color: #818cf8;
          }

          :global([data-theme="dark"]) .drawer-sheet {
            background: #111827;
            border: 1px solid #1f2937;
          }

          :global([data-theme="dark"]) .drawer-header {
            border-bottom-color: #1f2937;
          }

          :global([data-theme="dark"]) .drawer-title {
            color: #f8fafc;
          }

          :global([data-theme="dark"]) .btn-close {
            color: #94a3b8;
          }

          :global([data-theme="dark"]) .drawer-link {
            background: #1e293b;
            border-color: #374151;
            color: #f8fafc;
          }
        }
      `}</style>
    </>
  );
}
