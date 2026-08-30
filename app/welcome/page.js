// app/welcome/page.js - High-Converting Modern Retail OS Landing Page
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Icons from "@/components/Icons";

export default function WelcomePage() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("shopsavy_theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("shopsavy_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const features = [
    {
      icon: "⚡",
      title: "Lightning-Fast POS Terminal",
      desc: "Designed for high-rush checkout. Keyboard shortcuts (F2/Ctrl+K), instant camera barcode scanner, split payments (Cash/UPI/Udhar), and thermal receipt printing.",
      tag: "POS Ready",
      color: "#4F46E5",
    },
    {
      icon: "📦",
      title: "Smart Inventory & Stock Ledger",
      desc: "Every stock movement is recorded in a double-entry audit ledger. Track low-stock alerts, near-expiry perishables, and barcode reconciliation.",
      tag: "Automated",
      color: "#10B981",
    },
    {
      icon: "📒",
      title: "Digital Customer Udhar Ledger",
      desc: "Never lose track of credit sales. Maintain running customer balance ledgers, record partial repayments, and share statements.",
      tag: "Zero Bad Debt",
      color: "#F59E0B",
    },
    {
      icon: "🚚",
      title: "Supplier Purchasing & POs",
      desc: "Create supplier purchase orders, track inward deliveries, manage supplier payables, and automatically restock store quantities.",
      tag: "Procurement",
      color: "#06B6D4",
    },
    {
      icon: "🏢",
      title: "Multi-Store & Warehouse Transfers",
      desc: "Manage multiple retail outlets and central warehouses with inter-store stock transfers, location-specific inventory, and regional pricing.",
      tag: "Multi-Location",
      color: "#8B5CF6",
    },
    {
      icon: "📊",
      title: "Financial Analytics & P&L Margins",
      desc: "Real-time Gross Profit margin analysis, Daily COGS calculation, top-selling category trends, and exportable tax reports.",
      tag: "Analytics",
      color: "#EC4899",
    },
  ];

  const stats = [
    { label: "Daily Transactions", val: "100,000+" },
    { label: "Barcode Scan Latency", val: "< 150ms" },
    { label: "Active Retail Stores", val: "5,000+" },
    { label: "System Uptime", val: "99.99%" },
  ];

  return (
    <div className="landing-container">
      {/* Top Navigation */}
      <header className="landing-header">
        <div className="landing-brand">
          <Icons.Logo size={36} />
          <div className="brand-text">
            <span className="brand-name">ShopSavy</span>
            <span className="brand-pill">Retail OS</span>
          </div>
        </div>

        <nav className="header-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            title="Toggle Light / Dark Mode"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Icons.Moon size={18} /> : <Icons.Sun size={18} color="#FBBF24" />}
          </button>

          <Link href="/login" className="btn-nav-login">
            <Icons.LogIn size={16} /> Sign In
          </Link>

          <Link href="/signup" className="btn-nav-signup">
            Create Account →
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="landing-hero">
        <div className="hero-badge">
          <span className="badge-dot">●</span>
          <span>Next-Generation Retail POS & Perpetual Inventory OS</span>
        </div>

        <h1 className="hero-title">
          Run Your Retail Store, Supermarket & POS on{" "}
          <span className="gradient-text">Autopilot</span>
        </h1>

        <p className="hero-subtitle">
          ShopSavy gives grocery stores, supermarkets, pharmacies, and retail chains a unified operating system: ultra-fast barcode checkout, automated inventory ledgers, Udhar credit tracking, and multi-location analytics.
        </p>

        {/* Primary Action Buttons */}
        <div className="hero-cta-group">
          <Link href="/" className="btn-cta-primary">
            <Icons.Sparkles size={20} />
            <span>Launch Live POS & Demo Store</span>
          </Link>

          <Link href="/login" className="btn-cta-secondary">
            <Icons.LogIn size={18} />
            <span>Merchant Sign In</span>
          </Link>

          <Link href="/signup" className="btn-cta-outline">
            <span>Register New Shop</span>
          </Link>
        </div>

        {/* Quick Demo Credential Pill */}
        <div className="demo-credentials-banner">
          <Icons.ShieldCheck size={18} color="#10B981" />
          <span>
            <strong>Instant Demo Access:</strong> Explore live features with preloaded retail inventory, POS register, and multi-store demo data!
          </span>
        </div>

        {/* Metrics Grid */}
        <div className="metrics-strip">
          {stats.map((s, idx) => (
            <div key={idx} className="metric-box">
              <span className="metric-val">{s.val}</span>
              <span className="metric-lbl">{s.label}</span>
            </div>
          ))}
        </div>

        {/* Core Features Grid */}
        <section className="features-section">
          <div className="section-heading-block">
            <h2 className="section-main-title">Everything Needed to Scale Modern Retail</h2>
            <p className="section-main-sub">Built from the ground up for high-density retail counter speed and precision.</p>
          </div>

          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="card-top-row">
                  <span className="feature-icon-badge" style={{ backgroundColor: `${f.color}15`, color: f.color }}>
                    {f.icon}
                  </span>
                  <span className="feature-tag" style={{ color: f.color, borderColor: `${f.color}30` }}>
                    {f.tag}
                  </span>
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ready to start CTA Banner */}
        <section className="cta-bottom-card">
          <div className="cta-content">
            <h2>Experience ShopSavy in Action</h2>
            <p>Join thousands of fast-growing stores streamlining their retail checkout and inventory controls today.</p>
          </div>
          <div className="cta-actions">
            <Link href="/" className="btn-cta-primary">
              <Icons.POS size={18} /> Open POS Terminal
            </Link>
            <Link href="/signup" className="btn-cta-secondary">
              Sign Up Now
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="landing-footer">
        <div>© {new Date().getFullYear()} ShopSavy Retail Operating System. All rights reserved.</div>
        <div className="footer-links">
          <Link href="/guide">User Guide & Shortcuts</Link>
          <Link href="/report">Support & Hotline</Link>
          <Link href="/login">Merchant Login</Link>
        </div>
      </footer>

      <style jsx>{`
        .landing-container {
          min-height: 100vh;
          background-color: var(--bg-app, #090d16);
          color: var(--text-main, #f8fafc);
          display: flex;
          flex-direction: column;
          font-family: inherit;
        }

        .landing-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 32px;
          border-bottom: 1px solid var(--border-subtle, #1f2937);
          background: var(--bg-card, #111827);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .landing-brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-text {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .brand-name {
          font-size: 20px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: var(--text-main, #f8fafc);
        }

        .brand-pill {
          font-size: 11px;
          font-weight: 700;
          background: rgba(99, 102, 241, 0.15);
          color: #818cf8;
          padding: 2px 8px;
          border-radius: 20px;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .theme-toggle-btn {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid var(--border-subtle, #374151);
          background: var(--bg-muted, #1e293b);
          color: var(--text-main, #f8fafc);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s;
        }

        .theme-toggle-btn:hover {
          background: var(--bg-card, #334155);
        }

        .btn-nav-login {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-main, #f8fafc);
          background: var(--bg-muted, #1e293b);
          border: 1px solid var(--border-subtle, #374151);
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.15s;
        }

        .btn-nav-login:hover {
          background: #334155;
          border-color: #6366f1;
        }

        .btn-nav-signup {
          background: #4f46e5;
          color: #ffffff;
          padding: 8px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 2px 8px rgba(79, 70, 229, 0.3);
          transition: all 0.15s;
        }

        .btn-nav-signup:hover {
          background: #4338ca;
          transform: translateY(-1px);
        }

        /* Hero */
        .landing-hero {
          flex: 1;
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 24px 80px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 100%;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.3);
          color: #818cf8;
          font-size: 12px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 24px;
          margin-bottom: 24px;
        }

        .badge-dot {
          color: #10b981;
          font-size: 10px;
        }

        .hero-title {
          font-size: 46px;
          font-weight: 900;
          line-height: 1.15;
          letter-spacing: -1.2px;
          max-width: 860px;
          color: var(--text-main, #f8fafc);
          margin-bottom: 20px;
        }

        .gradient-text {
          background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #06b6d4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 17px;
          color: var(--text-muted, #94a3b8);
          max-width: 760px;
          line-height: 1.6;
          margin-bottom: 36px;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .btn-cta-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
          color: #ffffff;
          padding: 13px 26px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.4);
          transition: all 0.15s ease;
        }

        .btn-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px -5px rgba(79, 70, 229, 0.5);
        }

        .btn-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-card, #111827);
          color: var(--text-main, #f8fafc);
          border: 1px solid var(--border-subtle, #374151);
          padding: 13px 22px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.15s ease;
        }

        .btn-cta-secondary:hover {
          background: var(--bg-muted, #1e293b);
          border-color: #6366f1;
        }

        .btn-cta-outline {
          color: #818cf8;
          border: 1px solid rgba(99, 102, 241, 0.3);
          background: rgba(99, 102, 241, 0.05);
          padding: 13px 22px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.15s ease;
        }

        .btn-cta-outline:hover {
          background: rgba(99, 102, 241, 0.15);
          border-color: #6366f1;
        }

        .demo-credentials-banner {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          color: var(--text-main, #f8fafc);
          font-size: 13px;
          padding: 10px 18px;
          border-radius: 10px;
          margin-bottom: 48px;
          max-width: 720px;
        }

        /* Metrics */
        .metrics-strip {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          width: 100%;
          margin-bottom: 70px;
        }

        .metric-box {
          background: var(--bg-card, #111827);
          border: 1px solid var(--border-subtle, #1f2937);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .metric-val {
          font-size: 28px;
          font-weight: 900;
          color: #818cf8;
          letter-spacing: -0.5px;
        }

        .metric-lbl {
          font-size: 12px;
          color: var(--text-muted, #94a3b8);
          font-weight: 600;
        }

        /* Features */
        .features-section {
          width: 100%;
          margin-bottom: 60px;
          text-align: left;
        }

        .section-heading-block {
          text-align: center;
          margin-bottom: 40px;
        }

        .section-main-title {
          font-size: 30px;
          font-weight: 800;
          color: var(--text-main, #f8fafc);
          letter-spacing: -0.5px;
        }

        .section-main-sub {
          font-size: 14px;
          color: var(--text-muted, #94a3b8);
          margin-top: 6px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .feature-card {
          background: var(--bg-card, #111827);
          border: 1px solid var(--border-subtle, #1f2937);
          border-radius: 14px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          transition: all 0.15s ease;
        }

        .feature-card:hover {
          border-color: #6366f1;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
        }

        .card-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .feature-icon-badge {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }

        .feature-tag {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 12px;
          border: 1px solid;
          text-transform: uppercase;
        }

        .feature-title {
          font-size: 17px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
        }

        .feature-desc {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
        }

        /* Bottom CTA */
        .cta-bottom-card {
          background: linear-gradient(135deg, rgba(79, 70, 229, 0.2) 0%, rgba(124, 58, 237, 0.2) 100%);
          border: 1px solid rgba(99, 102, 241, 0.4);
          border-radius: 16px;
          padding: 36px 40px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          text-align: left;
          flex-wrap: wrap;
          gap: 20px;
        }

        .cta-content h2 {
          font-size: 24px;
          font-weight: 800;
          color: #ffffff;
        }

        .cta-content p {
          font-size: 14px;
          color: #c7d2fe;
          margin-top: 4px;
        }

        .cta-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        /* Footer */
        .landing-footer {
          border-top: 1px solid var(--border-subtle, #1f2937);
          background: var(--bg-card, #111827);
          padding: 24px 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          color: var(--text-muted, #64748b);
          flex-wrap: wrap;
          gap: 12px;
        }

        .footer-links {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .footer-links a {
          color: var(--text-muted, #94a3b8);
          text-decoration: none;
          transition: color 0.15s;
        }

        .footer-links a:hover {
          color: #6366f1;
        }

        @media (max-width: 900px) {
          .hero-title {
            font-size: 32px;
          }
          .metrics-strip {
            grid-template-columns: repeat(2, 1fr);
          }
          .features-grid {
            grid-template-columns: 1fr;
          }
          .cta-bottom-card {
            flex-direction: column;
            text-align: center;
          }
          .landing-header {
            padding: 14px 16px;
          }
        }
      `}</style>
    </div>
  );
}
