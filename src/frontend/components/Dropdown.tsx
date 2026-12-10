// components/Dropdown.js - Custom High-End Interactive Popover Dropdown
"use client";

import React, { useState, useRef, useEffect } from "react";
import Icons from "./Icons";

export default function Dropdown({
  label = "",
  value,
  onChange,
  options = [], // [{ value, label, icon, badge, badgeColor, sub }]
  placeholder = "Select option",
  size = "md", // "sm" | "md" | "lg"
  icon = null,
  minWidth = "180px",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value) || {
    value,
    label: value === "ALL" ? placeholder : value,
  };

  // Close when clicking anywhere outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setIsOpen(false);
  };

  return (
    <div className="custom-dropdown-container" ref={dropdownRef} style={{ minWidth }}>
      {label && <label className="custom-dropdown-label">{label}</label>}

      <button
        type="button"
        className={`dropdown-trigger-btn ${isOpen ? "dropdown-open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="trigger-left">
          {icon && <span className="trigger-icon">{icon}</span>}
          {selectedOption?.icon && <span className="trigger-icon">{selectedOption.icon}</span>}
          <span className="trigger-label">{selectedOption.label || placeholder}</span>
        </div>

        <div className="trigger-right">
          {selectedOption.badge && (
            <span
              className="trigger-badge"
              style={{
                backgroundColor: selectedOption.badgeColor || "rgba(79, 70, 229, 0.1)",
                color: selectedOption.badgeColor ? "#ffffff" : "#4f46e5",
              }}
            >
              {selectedOption.badge}
            </span>
          )}
          <span className={`chevron-icon ${isOpen ? "chevron-rotated" : ""}`}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="dropdown-menu-popover" role="listbox">
          <div className="dropdown-options-scroll">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={String(opt.value)}
                  type="button"
                  className={`dropdown-opt-item ${isSelected ? "opt-selected" : ""}`}
                  onClick={() => handleSelect(opt.value)}
                  role="option"
                  aria-selected={isSelected}
                >
                  <div className="opt-main">
                    {opt.icon && <span className="opt-icon">{opt.icon}</span>}
                    <div className="opt-text-block">
                      <span className="opt-title">{opt.label}</span>
                      {opt.sub && <span className="opt-sub">{opt.sub}</span>}
                    </div>
                  </div>

                  <div className="opt-right">
                    {opt.badge && (
                      <span className="opt-badge" style={{ backgroundColor: opt.badgeColor || "#eef2ff", color: opt.badgeColor ? "#ffffff" : "#4f46e5" }}>
                        {opt.badge}
                      </span>
                    )}
                    {isSelected && (
                      <span className="opt-check">
                        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-dropdown-container {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          gap: 4px;
        }

        .custom-dropdown-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted, #64748b);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .dropdown-trigger-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          background: var(--bg-card, #ffffff);
          border: 1.5px solid var(--border-subtle, #cbd5e1);
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #0f172a);
          cursor: pointer;
          transition: all 0.15s ease-in-out;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          width: 100%;
        }

        .dropdown-trigger-btn:hover {
          border-color: var(--primary, #4f46e5);
          background: var(--bg-hover, #f8fafc);
        }

        .dropdown-open {
          border-color: var(--primary, #4f46e5) !important;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15) !important;
        }

        .trigger-left {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .trigger-icon {
          display: flex;
          align-items: center;
          font-size: 14px;
          color: #64748b;
        }

        .trigger-label {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .trigger-right {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .trigger-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 4px;
        }

        .chevron-icon {
          display: flex;
          align-items: center;
          color: #94a3b8;
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .chevron-rotated {
          transform: rotate(180deg);
          color: var(--primary, #4f46e5);
        }

        .dropdown-menu-popover {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 10px;
          box-shadow: 0 12px 28px -4px rgba(0, 0, 0, 0.12), 0 4px 10px -2px rgba(0, 0, 0, 0.05);
          z-index: 1000;
          padding: 6px;
          min-width: 220px;
          animation: popIn 0.15s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(-4px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .dropdown-options-scroll {
          max-height: 260px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .dropdown-opt-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 8px 10px;
          background: transparent;
          border: none;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-body, #334155);
          cursor: pointer;
          transition: background 0.12s, color 0.12s;
          text-align: left;
          width: 100%;
        }

        .dropdown-opt-item:hover {
          background: var(--bg-muted, #f1f5f9);
          color: var(--text-main, #0f172a);
        }

        .opt-selected {
          background: var(--primary-light, #eef2ff) !important;
          color: var(--primary, #4f46e5) !important;
          font-weight: 700;
        }

        .opt-main {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
          overflow: hidden;
        }

        .opt-icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .opt-text-block {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .opt-title {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .opt-sub {
          font-size: 10px;
          color: #94a3b8;
        }

        .opt-right {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .opt-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 4px;
        }

        .opt-check {
          display: flex;
          align-items: center;
        }

        :global([data-theme="dark"]) .dropdown-trigger-btn {
          background: #111827;
          border-color: #374151;
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .dropdown-trigger-btn:hover {
          background: #1e293b;
          border-color: #6366f1;
        }

        :global([data-theme="dark"]) .dropdown-menu-popover {
          background: #111827;
          border-color: #374151;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.5);
        }

        :global([data-theme="dark"]) .dropdown-opt-item {
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .dropdown-opt-item:hover {
          background: #1e293b;
          color: #ffffff;
        }

        :global([data-theme="dark"]) .opt-selected {
          background: #312e81 !important;
          color: #ffffff !important;
        }

        :global([data-theme="dark"]) .opt-selected .opt-title {
          color: #ffffff !important;
          font-weight: 700;
        }

        :global([data-theme="dark"]) .opt-selected .opt-sub {
          color: #c7d2fe !important;
        }

        :global([data-theme="dark"]) .opt-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .opt-sub {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .custom-dropdown-label {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .trigger-label {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .trigger-icon {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}
