// components/BarcodeScannerModal.js
"use client";

import React, { useState, useEffect, useRef } from "react";
import Icons from "./Icons";

export default function BarcodeScannerModal({ onScan, onClose }) {
  const [manualCode, setManualCode] = useState("");
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    let active = true;

    async function startCamera() {
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment" },
          });
          if (active) {
            streamRef.current = stream;
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              setCameraActive(true);
            }
          }
        } else {
          setCameraError("Camera access not supported in this browser.");
        }
      } catch (err) {
        console.warn("Camera access error:", err);
        setCameraError("Camera permission denied or camera not found. Please use manual barcode entry.");
      }
    }

    startCamera();

    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (manualCode.trim()) {
      onScan(manualCode.trim());
      onClose();
    }
  };

  const handleSimulateScan = (code) => {
    onScan(code);
    onClose();
  };

  return (
    <div className="scanner-overlay" onClick={onClose}>
      <div className="scanner-modal" onClick={(e) => e.stopPropagation()}>
        <div className="scanner-header">
          <div className="scanner-title">
            <Icons.Barcode size={20} color="#4F46E5" />
            <span>Scan Product Barcode / SKU</span>
          </div>
          <button className="btn-close" onClick={onClose}>
            <Icons.X size={18} />
          </button>
        </div>

        <div className="scanner-body">
          {/* Camera Viewfinder */}
          <div className="viewfinder-container">
            {cameraActive ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="scanner-video"
              />
            ) : (
              <div className="camera-placeholder">
                <Icons.Camera size={44} color="#94A3B8" />
                <p>{cameraError || "Initializing device camera..."}</p>
              </div>
            )}

            {/* Target Laser Overlay */}
            <div className="laser-overlay">
              <div className="target-corners"></div>
              <div className="laser-line"></div>
            </div>
          </div>

          <p className="scanner-tip">
            Align barcode within the target box. Compatible with handheld USB scanners & phone cameras.
          </p>

          {/* Quick Demo Barcodes for Quick Testing */}
          <div className="quick-barcodes">
            <span className="quick-label">Demo Scan:</span>
            <button type="button" onClick={() => handleSimulateScan("8901764012211")} className="quick-btn">
              Coke (8901764012211)
            </button>
            <button type="button" onClick={() => handleSimulateScan("8901058852331")} className="quick-btn">
              Maggi (8901058852331)
            </button>
            <button type="button" onClick={() => handleSimulateScan("8907881023901")} className="quick-btn">
              Nike T-Shirt
            </button>
          </div>

          {/* Manual Barcode / SKU Input */}
          <form onSubmit={handleManualSubmit} className="manual-form">
            <div className="input-group">
              <Icons.Barcode size={18} color="#64748B" />
              <input
                type="text"
                placeholder="Or type Barcode / SKU manually..."
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                autoFocus
                className="manual-input"
              />
              <button type="submit" className="manual-submit-btn">
                Add to Sale
              </button>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        .scanner-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .scanner-modal {
          background: #ffffff;
          border-radius: 14px;
          max-width: 480px;
          width: 100%;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .scanner-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .scanner-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #0f172a;
          font-size: 15px;
        }

        .btn-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 4px;
          border-radius: 6px;
        }

        .btn-close:hover {
          background: #e2e8f0;
        }

        .scanner-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .viewfinder-container {
          position: relative;
          width: 100%;
          height: 220px;
          background: #0f172a;
          border-radius: 10px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .scanner-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .camera-placeholder {
          color: #94a3b8;
          text-align: center;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          font-size: 13px;
        }

        .laser-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .target-corners {
          width: 70%;
          height: 60%;
          border: 2px dashed rgba(255, 255, 255, 0.7);
          border-radius: 8px;
          box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.3);
        }

        .laser-line {
          position: absolute;
          width: 68%;
          height: 2px;
          background: #ef4444;
          box-shadow: 0 0 8px #ef4444;
          animation: scanAnim 2s infinite ease-in-out;
        }

        @keyframes scanAnim {
          0% { transform: translateY(-40px); }
          50% { transform: translateY(40px); }
          100% { transform: translateY(-40px); }
        }

        .scanner-tip {
          font-size: 12px;
          color: #64748b;
          text-align: center;
          margin: 0;
        }

        .quick-barcodes {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          background: #f1f5f9;
          padding: 8px 12px;
          border-radius: 8px;
        }

        .quick-label {
          font-size: 11px;
          font-weight: 600;
          color: #475569;
        }

        .quick-btn {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
          color: #1e293b;
          cursor: pointer;
          transition: all 0.15s;
        }

        .quick-btn:hover {
          border-color: #4f46e5;
          color: #4f46e5;
          background: #eef2ff;
        }

        .manual-form {
          margin-top: 4px;
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 8px 12px;
          background: #ffffff;
          transition: border-color 0.15s;
        }

        .input-group:focus-within {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .manual-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 14px;
          color: #0f172a;
        }

        .manual-submit-btn {
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .manual-submit-btn:hover {
          background: #4338ca;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .scanner-modal {
          background: #111827;
          border-color: #374151;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        }

        :global([data-theme="dark"]) .scanner-header {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .scanner-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .btn-close {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .btn-close:hover {
          background: #1e293b;
          color: #ffffff;
        }

        :global([data-theme="dark"]) .input-group {
          background: #1e293b;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .manual-input {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .quick-btn {
          background: #1e293b;
          border-color: #374151;
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .quick-btn:hover {
          background: #312e81;
          color: #ffffff;
          border-color: #6366f1;
        }
      `}</style>
    </div>
  );
}
