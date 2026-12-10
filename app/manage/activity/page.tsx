// app/manage/activity/page.js - Store Activity Audit Log
"use client";

import React, { useState, useEffect } from "react";
import getRetailStore from "@/lib/store";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";

export default function ActivityLogPage() {
  const [storeState, setStoreState] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("ALL");

  useEffect(() => {
    const store = getRetailStore();
    setStoreState(store.getState());
    const unsub = store.subscribe((st) => setStoreState({ ...st }));
    return unsub;
  }, []);

  if (!storeState) return null;

  const logs = storeState.activityLogs || [];

  const q = searchQuery.toLowerCase().trim();
  const filteredLogs = logs.filter((log) => {
    const matchesAction = actionFilter === "ALL" || log.action === actionFilter;
    const matchesSearch =
      !q ||
      log.actor.toLowerCase().includes(q) ||
      log.role.toLowerCase().includes(q) ||
      log.details.toLowerCase().includes(q);
    return matchesAction && matchesSearch;
  });

  return (
    <div className="activity-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Store Activity & Security Audit Log</h1>
          <p className="page-subtitle">
            Complete chronological event trail of all price changes, stock adjustments, sales, refunds, and logins
          </p>
        </div>
      </div>

      {/* Filter Card */}
      <div className="retail-card filter-card">
        <div className="filter-row">
          <div className="search-box">
            <Icons.Search size={16} color="#64748B" />
            <input
              type="text"
              placeholder="Search activity events, staff member, or action details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-item">
            <label className="filter-label">Event Action:</label>
            <Dropdown
              value={actionFilter}
              onChange={setActionFilter}
              minWidth="220px"
              options={[
                { value: "ALL", label: `All Event Types (${logs.length})` },
                { value: "INVOICE_CREATED", label: "Invoice Created", badge: "SALE" },
                { value: "STOCK_ADJUSTMENT", label: "Stock Adjustment", badge: "STOCK" },
                { value: "REFUND_PROCESSED", label: "Refund Processed", badge: "REFUND" },
                { value: "PRICE_CHANGE", label: "Price Change", badge: "PRICE" },
                { value: "STOCK_COUNT", label: "Stock Count", badge: "AUDIT" },
                { value: "PO_CREATED", label: "PO Created", badge: "PO" },
                { value: "PO_RECEIVED", label: "PO Received", badge: "PO" },
                { value: "UDHAR_PAYMENT", label: "Udhar Payment", badge: "UDHAR" },
                { value: "EXPENSE_ADDED", label: "Expense Added", badge: "EXP" },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Timeline List */}
      <div className="timeline-container" style={{ marginTop: "20px" }}>
        {filteredLogs.map((item, idx) => (
          <div key={item.id || idx} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="retail-card timeline-card">
              <div className="timeline-header">
                <div className="timeline-actor">
                  <strong>{item.actor}</strong>
                  <span className="role-tag">{item.role}</span>
                </div>
                <span className="timeline-time">
                  {new Date(item.timestamp).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}{" "}
                  at{" "}
                  {new Date(item.timestamp).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="timeline-action-badge">
                <span className="action-tag">{item.action}</span>
              </div>
              <p className="timeline-details">{item.details}</p>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .activity-page {
          display: flex;
          flex-direction: column;
        }

        .filter-card {
          padding: 12px 16px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #cbd5e1);
          padding: 7px 12px;
          border-radius: 8px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
          background: transparent;
          color: var(--text-main, #0f172a);
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted, #64748b);
          white-space: nowrap;
        }

        .timeline-container {
          position: relative;
          padding-left: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .timeline-container::before {
          content: "";
          position: absolute;
          left: 7px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: var(--border-subtle, #e2e8f0);
        }

        .timeline-item {
          position: relative;
        }

        .timeline-dot {
          position: absolute;
          left: -24px;
          top: 16px;
          width: 14px;
          height: 14px;
          border-radius: 7px;
          background: var(--primary, #4f46e5);
          border: 3px solid var(--bg-app, #ffffff);
          box-shadow: 0 0 0 1px var(--border-strong, #cbd5e1);
        }

        .timeline-card {
          padding: 14px 18px;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
        }

        .timeline-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .timeline-actor {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-main, #0f172a);
        }

        .role-tag {
          font-size: 10px;
          font-weight: 700;
          color: var(--primary, #4f46e5);
          background: var(--primary-light, #eef2ff);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .timeline-time {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .timeline-action-badge {
          margin-bottom: 4px;
        }

        .action-tag {
          font-size: 10px;
          font-weight: 800;
          color: var(--text-body, #475569);
          background: var(--bg-muted, #f1f5f9);
          border: 1px solid var(--border-subtle, transparent);
          padding: 2px 6px;
          border-radius: 4px;
          font-family: monospace;
        }

        .timeline-details {
          font-size: 13px;
          color: var(--text-body, #334155);
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}
