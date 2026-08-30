// app/loading.js - Interactive Dual-Circle Orbiting Brand Loader
"use client";

import React from "react";

export default function Loading() {
  return (
    <div className="interactive-loader-viewport">
      <div className="loader-center-stage">
        {/* Dual Orbiting Half-Circles & Center Logo */}
        <div className="orbit-loader-wrapper">
          {/* Outer Rotating Dual-Arc (Clockwise) */}
          <div className="outer-half-circle-ring"></div>

          {/* Inner Counter-Rotating Dual-Arc (Counter-Clockwise) */}
          <div className="inner-half-circle-ring"></div>

          {/* Glowing Ambient Radial Aura */}
          <div className="ambient-glow-aura"></div>

          {/* Centered Pulsing ShopSavy Application Logo */}
          <div className="center-app-logo">
            <svg viewBox="0 0 64 64" width="46" height="46" className="brand-svg">
              <defs>
                <linearGradient id="orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
                <filter id="logo-drop" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#4F46E5" floodOpacity="0.4" />
                </filter>
              </defs>
              <rect width="64" height="64" rx="16" fill="url(#orbit-grad)" filter="url(#logo-drop)" />
              <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
              <path d="M26 21 C26 15, 38 15, 38 21" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
              <path d="M19 23 L45 23 L42 49 C41.8 51, 40 52, 38 52 L26 52 C24 52, 22.2 51, 22 49 Z" fill="#FFFFFF" />
              <path d="M34 27 L27 37 L33 37 L30 47 L38 35 L32 35 Z" fill="#4F46E5" />
            </svg>
          </div>
        </div>

        {/* Brand Text & Status */}
        <div className="loader-copy-box">
          <div className="brand-row">
            <span className="brand-name">ShopSavy</span>
            <span className="brand-pill">Retail OS</span>
          </div>
          <p className="loader-status-text">
            Initializing retail ledger & live inventory
            <span className="jumping-dots">
              <span>.</span><span>.</span><span>.</span>
            </span>
          </p>
        </div>
      </div>

      <style jsx>{`
        .interactive-loader-viewport {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(248, 250, 252, 0.95);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 99999;
          animation: fadeIn 0.2s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .loader-center-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .orbit-loader-wrapper {
          position: relative;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Ambient Glow Aura behind logo */
        .ambient-glow-aura {
          position: absolute;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(79, 70, 229, 0.35) 0%, rgba(124, 58, 237, 0.15) 50%, transparent 70%);
          filter: blur(10px);
          animation: auraBreath 2s ease-in-out infinite alternate;
        }

        @keyframes auraBreath {
          0% { transform: scale(0.9); opacity: 0.5; }
          100% { transform: scale(1.3); opacity: 0.9; }
        }

        /* Outer Dual-Arc Half Circle (Clockwise) */
        .outer-half-circle-ring {
          position: absolute;
          width: 110px;
          height: 110px;
          border-radius: 50%;
          border: 3.5px solid transparent;
          border-top-color: #4f46e5;
          border-bottom-color: #7c3aed;
          box-shadow: 0 0 12px rgba(79, 70, 229, 0.3);
          animation: rotateClockwise 1.3s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;
        }

        @keyframes rotateClockwise {
          0% { transform: rotate(0deg); }
          50% { transform: rotate(180deg); }
          100% { transform: rotate(360deg); }
        }

        /* Inner Dual-Arc Half Circle (Counter-Clockwise) */
        .inner-half-circle-ring {
          position: absolute;
          width: 88px;
          height: 88px;
          border-radius: 50%;
          border: 3px solid transparent;
          border-left-color: #06b6d4;
          border-right-color: #10b981;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.3);
          animation: rotateCounterClockwise 1.7s linear infinite;
        }

        @keyframes rotateCounterClockwise {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }

        /* Centered Pulsing Logo */
        .center-app-logo {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: logoFloat 2s ease-in-out infinite alternate;
        }

        @keyframes logoFloat {
          0% { transform: scale(0.96) translateY(0); }
          100% { transform: scale(1.04) translateY(-2px); }
        }

        .loader-copy-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-align: center;
        }

        .brand-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .brand-name {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        .brand-pill {
          font-size: 10px;
          font-weight: 700;
          color: #4f46e5;
          background: #eef2ff;
          border: 1px solid #c7d2fe;
          padding: 2px 7px;
          border-radius: 6px;
          text-transform: uppercase;
        }

        .loader-status-text {
          font-size: 13px;
          font-weight: 500;
          color: #64748b;
          margin: 0;
        }

        .jumping-dots span {
          display: inline-block;
          font-weight: 900;
          color: #4f46e5;
          animation: bounceDots 1.4s infinite ease-in-out;
        }

        .jumping-dots span:nth-child(1) { animation-delay: 0s; }
        .jumping-dots span:nth-child(2) { animation-delay: 0.2s; }
        .jumping-dots span:nth-child(3) { animation-delay: 0.4s; }

        @keyframes bounceDots {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.3; }
          40% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
