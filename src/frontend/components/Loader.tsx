// components/Loader.js - Interactive Dual-Circle Orbiting Brand Loader
"use client";

import React from "react";

export default function Loader({
  type = "brand", // "brand" | "fullscreen" | "spinner" | "skeleton" | "inline"
  message = "Loading ShopSavy...",
  size = "md", // "sm" | "md" | "lg"
}) {
  if (type === "fullscreen") {
    return (
      <div className="loader-fullscreen-backdrop">
        <div className="orbit-loader-container">
          <div className="orbit-rings-box">
            {/* Outer Half-Circle Arc Ring */}
            <div className="outer-arc-ring"></div>
            {/* Inner Counter-Rotating Half-Circle Arc Ring */}
            <div className="inner-arc-ring"></div>
            {/* Ambient Aura */}
            <div className="ambient-glow"></div>
            {/* Centered Brand Icon */}
            <div className="center-brand-badge">
              <svg viewBox="0 0 64 64" width="40" height="40">
                <defs>
                  <linearGradient id="ldr-grad-fs" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="50%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                <rect width="64" height="64" rx="14" fill="url(#ldr-grad-fs)" />
                <path d="M26 21 C26 15, 38 15, 38 21" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
                <path d="M19 23 L45 23 L42 49 C41.8 51, 40 52, 38 52 L26 52 C24 52, 22.2 51, 22 49 Z" fill="#FFFFFF" />
                <path d="M34 27 L27 37 L33 37 L30 47 L38 35 L32 35 Z" fill="#4F46E5" />
              </svg>
            </div>
          </div>

          <p className="orbit-message">{message}</p>
        </div>

        <style jsx>{`
          .loader-fullscreen-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(15, 23, 42, 0.7);
            backdrop-filter: blur(6px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 999999;
            animation: fadeIn 0.15s ease-out;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          .orbit-loader-container {
            background: #ffffff;
            border-radius: 16px;
            padding: 32px 40px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }

          .orbit-rings-box {
            position: relative;
            width: 100px;
            height: 100px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .outer-arc-ring {
            position: absolute;
            width: 96px;
            height: 96px;
            border-radius: 50%;
            border: 3px solid transparent;
            border-top-color: #4f46e5;
            border-bottom-color: #7c3aed;
            box-shadow: 0 0 10px rgba(79, 70, 229, 0.3);
            animation: rotClockwise 1.2s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;
          }

          @keyframes rotClockwise {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .inner-arc-ring {
            position: absolute;
            width: 76px;
            height: 76px;
            border-radius: 50%;
            border: 2.5px solid transparent;
            border-left-color: #06b6d4;
            border-right-color: #10b981;
            box-shadow: 0 0 8px rgba(6, 182, 212, 0.3);
            animation: rotCounterClockwise 1.5s linear infinite;
          }

          @keyframes rotCounterClockwise {
            0% { transform: rotate(360deg); }
            100% { transform: rotate(0deg); }
          }

          .ambient-glow {
            position: absolute;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(79, 70, 229, 0.4) 0%, transparent 70%);
            filter: blur(8px);
          }

          .center-brand-badge {
            position: relative;
            z-index: 2;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: floatLogo 2s ease-in-out infinite alternate;
          }

          @keyframes floatLogo {
            0% { transform: scale(0.95); }
            100% { transform: scale(1.05); }
          }

          .orbit-message {
            font-size: 14px;
            font-weight: 700;
            color: #0f172a;
            margin: 0;
          }
        `}</style>
      </div>
    );
  }

  if (type === "brand") {
    return (
      <div className="brand-loader-container">
        <div className="orbit-rings-box">
          <div className="outer-arc-ring"></div>
          <div className="inner-arc-ring"></div>
          <div className="ambient-glow"></div>
          <div className="center-brand-badge">
            <svg viewBox="0 0 64 64" width="38" height="38">
              <defs>
                <linearGradient id="ldr-grad-b" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="50%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              <rect width="64" height="64" rx="14" fill="url(#ldr-grad-b)" />
              <path d="M26 21 C26 15, 38 15, 38 21" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
              <path d="M19 23 L45 23 L42 49 C41.8 51, 40 52, 38 52 L26 52 C24 52, 22.2 51, 22 49 Z" fill="#FFFFFF" />
              <path d="M34 27 L27 37 L33 37 L30 47 L38 35 L32 35 Z" fill="#4F46E5" />
            </svg>
          </div>
        </div>

        {message && <p className="orbit-message">{message}</p>}

        <style jsx>{`
          .brand-loader-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 30px;
            gap: 14px;
          }

          .orbit-rings-box {
            position: relative;
            width: 90px;
            height: 90px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .outer-arc-ring {
            position: absolute;
            width: 86px;
            height: 86px;
            border-radius: 50%;
            border: 3px solid transparent;
            border-top-color: #4f46e5;
            border-bottom-color: #7c3aed;
            animation: rotClockwise 1.2s cubic-bezier(0.55, 0.15, 0.45, 0.85) infinite;
          }

          @keyframes rotClockwise {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .inner-arc-ring {
            position: absolute;
            width: 68px;
            height: 68px;
            border-radius: 50%;
            border: 2.5px solid transparent;
            border-left-color: #06b6d4;
            border-right-color: #10b981;
            animation: rotCounterClockwise 1.5s linear infinite;
          }

          @keyframes rotCounterClockwise {
            0% { transform: rotate(360deg); }
            100% { transform: rotate(0deg); }
          }

          .ambient-glow {
            position: absolute;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(79, 70, 229, 0.3) 0%, transparent 70%);
            filter: blur(6px);
          }

          .center-brand-badge {
            position: relative;
            z-index: 2;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: floatLogo 2s ease-in-out infinite alternate;
          }

          @keyframes floatLogo {
            0% { transform: scale(0.95); }
            100% { transform: scale(1.05); }
          }

          .orbit-message {
            font-size: 13px;
            font-weight: 600;
            color: #64748b;
            margin: 0;
          }
        `}</style>
      </div>
    );
  }

  if (type === "skeleton") {
    return (
      <div className="skeleton-wrapper">
        <div className="skeleton-line" style={{ width: "40%", height: "16px" }}></div>
        <div className="skeleton-line" style={{ width: "100%", height: "12px" }}></div>
        <div className="skeleton-line" style={{ width: "80%", height: "12px" }}></div>
        <div className="skeleton-line" style={{ width: "60%", height: "12px" }}></div>
        <style jsx>{`
          .skeleton-wrapper {
            display: flex;
            flex-direction: column;
            gap: 8px;
            width: 100%;
            padding: 12px 0;
          }
          .skeleton-line {
            background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
            background-size: 200% 100%;
            border-radius: 4px;
            animation: shimmer 1.5s infinite;
          }
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}</style>
      </div>
    );
  }

  const spinnerSizeClass =
    size === "sm" ? "spinner-sm" : size === "lg" ? "spinner-lg" : "spinner-md";

  return (
    <div className={`loader-inline ${type === "inline" ? "display-inline" : "display-flex"}`}>
      <div className={`spinner-circle ${spinnerSizeClass}`}></div>
      {message && <span className="loader-inline-text">{message}</span>}

      <style jsx>{`
        .loader-inline {
          align-items: center;
          gap: 8px;
        }

        .display-flex {
          display: flex;
          justify-content: center;
          padding: 16px;
        }

        .display-inline {
          display: inline-flex;
        }

        .spinner-circle {
          border: 2px solid #e2e8f0;
          border-top-color: #4f46e5;
          border-right-color: #7c3aed;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }

        .spinner-sm {
          width: 14px;
          height: 14px;
          border-width: 2px;
        }

        .spinner-md {
          width: 22px;
          height: 22px;
          border-width: 2.5px;
        }

        .spinner-lg {
          width: 32px;
          height: 32px;
          border-width: 3px;
        }

        .loader-inline-text {
          font-size: 13px;
          color: #64748b;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}
