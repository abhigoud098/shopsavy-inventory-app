// components/ThermalReceiptModal.js
"use client";

import React, { useRef } from "react";
import Icons from "./Icons";

export default function ThermalReceiptModal({ sale, settings, onClose }) {
  const receiptRef = useRef(null);

  if (!sale) return null;

  const shopName = settings?.shopName || "ShopSavy SuperMart";
  const address = settings?.address || "Commercial Complex, M.P. Nagar, Bhopal";
  const phone = settings?.phone || "+91 98765 43210";
  const gstin = settings?.gstin || "23AABCU9603R1ZM";
  const currency = settings?.currency || "₹";
  const receiptFooter = settings?.receiptFooter || "Thank you for your visit!";

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const lines = [
      `*🧾 ${shopName} - Invoice ${sale.invoiceNumber}*`,
      `Date: ${new Date(sale.date).toLocaleString("en-IN")}`,
      `Customer: ${sale.customerName || "Walk-in"}`,
      `────────────────────────`,
      ...sale.items.map(
        (i) => `${i.productName} x ${i.quantity} = ${currency}${i.total}`
      ),
      `────────────────────────`,
      `Subtotal: ${currency}${sale.subtotal}`,
      sale.discountTotal > 0 ? `Discount: -${currency}${sale.discountTotal}` : null,
      `Tax / GST: ${currency}${sale.taxTotal}`,
      `*TOTAL PAID: ${currency}${sale.grandTotal}* (${sale.paymentMethod})`,
      `────────────────────────`,
      `${receiptFooter}`,
    ].filter(Boolean);

    const message = encodeURIComponent(lines.join("\n"));
    const phoneClean = (sale.customerPhone || "").replace(/\D/g, "");
    const waUrl = phoneClean
      ? `https://wa.me/91${phoneClean}?text=${message}`
      : `https://wa.me/?text=${message}`;

    window.open(waUrl, "_blank");
  };

  return (
    <div className="receipt-overlay" onClick={onClose}>
      <div className="receipt-container" onClick={(e) => e.stopPropagation()}>
        {/* Action Header */}
        <div className="receipt-actions no-print">
          <div className="action-title">
            <Icons.Printer size={20} color="#4F46E5" />
            <span>Sale Receipt Generated</span>
          </div>
          <div className="action-buttons">
            <button className="btn-print" onClick={handlePrint} autoFocus>
              <Icons.Printer size={16} /> Print Slip
            </button>
            <button className="btn-whatsapp" onClick={handleWhatsAppShare}>
              <Icons.Share2 size={16} /> WhatsApp
            </button>
            <button className="btn-close" onClick={onClose}>
              <Icons.X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Thermal Paper (80mm standard width) */}
        <div className="thermal-slip" ref={receiptRef}>
          <div className="slip-header">
            <h2 className="shop-title">{shopName}</h2>
            <p className="shop-sub">{settings?.tagline}</p>
            <p className="shop-info">{address}</p>
            <p className="shop-info">Phone: {phone}</p>
            <p className="shop-info"><strong>GSTIN:</strong> {gstin}</p>
          </div>

          <div className="slip-divider">================================</div>

          <div className="slip-meta">
            <div>
              <span><strong>Invoice:</strong> #{sale.invoiceNumber}</span>
              <span style={{ float: "right" }}><strong>Pay:</strong> {sale.paymentMethod}</span>
            </div>
            <div>
              <span><strong>Date:</strong> {new Date(sale.date).toLocaleDateString("en-IN")}</span>
              <span style={{ float: "right" }}><strong>Time:</strong> {new Date(sale.date).toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <div>
              <span><strong>Customer:</strong> {sale.customerName || "Walk-in"}</span>
              {sale.customerPhone && <span style={{ float: "right" }}>{sale.customerPhone}</span>}
            </div>
            <div>
              <span><strong>Cashier:</strong> {sale.cashierName || "Aman"}</span>
            </div>
          </div>

          <div className="slip-divider">--------------------------------</div>

          <table className="slip-items">
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>ITEM</th>
                <th style={{ textAlign: "center" }}>QTY</th>
                <th style={{ textAlign: "right" }}>PRICE</th>
                <th style={{ textAlign: "right" }}>AMT</th>
              </tr>
            </thead>
            <tbody>
              {sale.items.map((item, idx) => (
                <tr key={idx}>
                  <td className="item-name">
                    {item.productName}
                    {item.discount > 0 && <span className="item-disc"> (-₹{item.discount})</span>}
                  </td>
                  <td style={{ textAlign: "center" }}>{item.quantity}</td>
                  <td style={{ textAlign: "right" }}>{currency}{item.unitPrice}</td>
                  <td style={{ textAlign: "right" }}>{currency}{item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="slip-divider">--------------------------------</div>

          <div className="slip-summary">
            <div className="sum-row">
              <span>Items Total / Subtotal:</span>
              <span>{currency}{sale.subtotal.toFixed(2)}</span>
            </div>
            {sale.discountTotal > 0 && (
              <div className="sum-row text-success">
                <span>Discount:</span>
                <span>-{currency}{sale.discountTotal.toFixed(2)}</span>
              </div>
            )}
            <div className="sum-row">
              <span>GST / Taxes:</span>
              <span>{currency}{sale.taxTotal.toFixed(2)}</span>
            </div>
            <div className="slip-divider">================================</div>
            <div className="sum-row grand-total">
              <span>NET PAYABLE:</span>
              <span>{currency}{sale.grandTotal.toFixed(2)}</span>
            </div>
            <div className="sum-row">
              <span>Payment Mode:</span>
              <span>{sale.paymentMethod} (PAID)</span>
            </div>
          </div>

          <div className="slip-divider">--------------------------------</div>

          {/* Barcode & UPI Simulation */}
          <div className="slip-barcode-area">
            <div className="barcode-mock">
              ||| | |||| | ||| |||| | || | ||| |||| |
            </div>
            <p className="barcode-num">*{sale.invoiceNumber}*</p>
          </div>

          <div className="slip-footer">
            <p className="footer-msg">{receiptFooter}</p>
            <p className="powered-by">Powered by ShopSavy Retail OS</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .receipt-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .receipt-container {
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          max-height: 90vh;
          overflow-y: auto;
          width: 100%;
          max-width: 440px;
          display: flex;
          flex-direction: column;
        }

        .receipt-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
        }

        .action-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #1e293b;
          font-size: 14px;
        }

        .action-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-print {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .btn-print:hover {
          background: #4338ca;
        }

        .btn-whatsapp {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #10b981;
          color: #ffffff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-whatsapp:hover {
          background: #059669;
        }

        .btn-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
        }

        .btn-close:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .receipt-actions {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .action-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .btn-close {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .btn-close:hover {
          background: #1e293b;
          color: #ffffff;
        }

        .thermal-slip {
          padding: 24px 28px;
          font-family: 'Courier New', Courier, monospace;
          color: #111827;
          background: #ffffff;
          font-size: 13px;
          line-height: 1.4;
        }

        .slip-header {
          text-align: center;
        }

        .shop-title {
          font-size: 18px;
          font-weight: 800;
          margin: 0;
          color: #000000;
        }

        .shop-sub {
          font-size: 11px;
          margin: 2px 0 4px;
          color: #4b5563;
        }

        .shop-info {
          font-size: 11px;
          margin: 2px 0;
          color: #374151;
        }

        .slip-divider {
          text-align: center;
          letter-spacing: 1px;
          font-weight: 600;
          margin: 8px 0;
          color: #4b5563;
          user-select: none;
        }

        .slip-meta {
          font-size: 12px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .slip-items {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
          margin: 6px 0;
        }

        .slip-items th {
          border-bottom: 1px dashed #6b7280;
          padding: 4px 2px;
          font-size: 11px;
          font-weight: bold;
        }

        .slip-items td {
          padding: 4px 2px;
          vertical-align: top;
        }

        .item-name {
          max-width: 140px;
          word-break: break-word;
        }

        .item-disc {
          color: #059669;
          font-size: 10px;
        }

        .slip-summary {
          font-size: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sum-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .grand-total {
          font-size: 15px;
          font-weight: 800;
          color: #000000;
          margin: 4px 0;
        }

        .slip-barcode-area {
          text-align: center;
          margin-top: 12px;
        }

        .barcode-mock {
          font-size: 18px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .barcode-num {
          font-size: 10px;
          margin: 2px 0 0;
          color: #4b5563;
        }

        .slip-footer {
          text-align: center;
          margin-top: 14px;
          font-size: 11px;
        }

        .footer-msg {
          margin: 0 0 4px;
          font-style: italic;
        }

        .powered-by {
          font-size: 9px;
          color: #6b7280;
          margin: 0;
          text-transform: uppercase;
        }

        @media print {
          .no-print {
            display: none !important;
          }
          body * {
            visibility: hidden;
          }
          .receipt-overlay {
            position: absolute;
            left: 0;
            top: 0;
            background: transparent;
            padding: 0;
            display: block;
          }
          .receipt-container {
            box-shadow: none;
            max-width: 100%;
            border-radius: 0;
          }
          .thermal-slip, .thermal-slip * {
            visibility: visible;
          }
          .thermal-slip {
            position: absolute;
            left: 0;
            top: 0;
            width: 80mm;
            padding: 4mm;
          }
        }
      `}</style>
    </div>
  );
}
