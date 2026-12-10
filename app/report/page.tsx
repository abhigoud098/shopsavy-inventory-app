// app/report/page.js - Help & Support
"use client";

import React, { useState } from "react";
import Icons from "@/components/Icons";
import Dropdown from "@/components/Dropdown";

export default function HelpReportPage() {
  const [feedback, setFeedback] = useState("");
  const [category, setCategory] = useState("Feature Request");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="help-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Help, Support & Product Feedback</h1>
          <p className="page-subtitle">
            Need assistance or have suggestions for ShopSavy? Contact the engineering & support team
          </p>
        </div>
      </div>

      <div className="help-grid">
        <div className="retail-card">
          <h2 className="card-title">Submit Support Ticket / Feature Idea</h2>
          <p className="card-sub" style={{ marginBottom: "16px" }}>
            Our retail software engineering team reviews tickets within 24 hours
          </p>

          {submitted ? (
            <div className="thank-you-box">
              <Icons.CheckCircle size={36} color="#10B981" />
              <h3>Thank you for your feedback!</h3>
              <p>Your ticket has been logged with reference #TKT-{Date.now().toString().slice(-4)}.</p>
              <button className="btn-secondary" onClick={() => { setSubmitted(false); setFeedback(""); }}>
                Submit another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <label className="form-label">Feedback Category</label>
                <Dropdown
                  value={category}
                  onChange={setCategory}
                  minWidth="100%"
                  options={[
                    { value: "Feature Request", label: "Feature Request", icon: "💡" },
                    { value: "Bug Report", label: "Bug / Issue Report", icon: "🐛" },
                    { value: "Thermal Printer Setup", label: "Thermal Printer Setup Assistance", icon: "🖨️" },
                    { value: "General Question", label: "General Question", icon: "❓" },
                  ]}
                />
              </div>

              <div>
                <label className="form-label">Your Message / Suggestion *</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Describe your issue or what feature you'd like to see added to ShopSavy..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="form-textarea"
                />
              </div>

              <button type="submit" className="btn-primary" style={{ justifyContent: "center" }}>
                <Icons.Send size={16} /> Submit Message
              </button>
            </form>
          )}
        </div>

        <div className="side-support-cards">
          <div className="retail-card">
            <h3 className="contact-title">Direct Support Channels</h3>
            <div className="support-list">
              <div className="sup-item">
                <span className="sup-icon">📧</span>
                <div>
                  <strong>Email Support</strong>
                  <p>abhigoud198484@gmail.com</p>
                </div>
              </div>
              <div className="sup-item">
                <span className="sup-icon">📞</span>
                <div>
                  <strong>Merchant Hotline</strong>
                  <p>+91 98765 43210 (9 AM - 9 PM)</p>
                </div>
              </div>
              <div className="sup-item">
                <span className="sup-icon">🌐</span>
                <div>
                  <strong>Live Demo & Docs</strong>
                  <p>stocksavy.vercel.app</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .help-page {
          display: flex;
          flex-direction: column;
        }

        .help-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 20px;
        }

        @media (max-width: 900px) {
          .help-grid {
            grid-template-columns: 1fr;
          }
        }

        .thank-you-box {
          text-align: center;
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: #0f172a;
        }

        .side-support-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .contact-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
          margin-bottom: 14px;
        }

        .support-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sup-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 10px;
          background: var(--bg-muted, #f8fafc);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 8px;
          font-size: 13px;
          color: var(--text-main, #0f172a);
        }

        .sup-item p {
          color: var(--text-muted, #64748b);
          font-size: 12px;
          margin-top: 2px;
        }

        .sup-icon {
          font-size: 20px;
        }

        :global([data-theme="dark"]) .contact-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .sup-item {
          background: #1e293b;
          border-color: #374151;
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .sup-item p {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .thank-you-box {
          color: #f8fafc;
        }
      `}</style>
    </div>
  );
}
