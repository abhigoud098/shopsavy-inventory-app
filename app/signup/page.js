// app/signup/page.js - Modern Retail Merchant Account Registration
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Icons from "@/components/Icons";

export default function Signup() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data) => {
    setErrorMsg("");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const response = await res.json();
      if (response.success || res.ok) {
        if (data.number) {
          localStorage.setItem("number", data.number);
        }
        router.push("/");
      } else {
        setErrorMsg(response.error || "Failed to create store account. Please try again.");
      }
    } catch (err) {
      // Fallback redirect for offline demo
      if (data.number) {
        localStorage.setItem("number", data.number);
      }
      router.push("/");
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        {/* Brand Header */}
        <div className="brand-header">
          <Link href="/welcome" className="logo-link">
            <Icons.Logo size={44} />
          </Link>
          <h1 className="signup-title">Create Shop Account</h1>
          <p className="signup-subtitle">Set up your retail store profile & get POS register ready in 60 seconds</p>
        </div>

        {/* Signup Card */}
        <div className="retail-card signup-card">
          {errorMsg && (
            <div className="error-banner">
              <Icons.AlertTriangle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
            <div className="field-group">
              <label className="field-label">Shop / Store Name</label>
              <div className="input-icon-wrapper">
                <Icons.Store size={18} color="#64748b" />
                <input
                  placeholder="e.g. SuperMart Retail & Grocery"
                  className="form-input custom-signup-input"
                  type="text"
                  autoFocus
                  {...register("name", { required: "Shop name is required" })}
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Mobile Number</label>
              <div className="input-icon-wrapper">
                <Icons.Phone size={18} color="#64748b" />
                <input
                  placeholder="e.g. 9876543210"
                  className="form-input custom-signup-input"
                  type="tel"
                  {...register("number", { required: "Mobile number is required" })}
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Create Shop Password</label>
              <div className="input-icon-wrapper">
                <Icons.Lock size={18} color="#64748b" />
                <input
                  placeholder="Choose a secure password"
                  className="form-input custom-signup-input"
                  type="password"
                  {...register("pass", { required: "Password is required" })}
                />
              </div>
            </div>

            <button type="submit" className="btn-submit-signup" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Icons.Spinner size={18} color="#ffffff" />
                  <span>Setting Up Store...</span>
                </>
              ) : (
                <>
                  <Icons.CheckCircle size={18} />
                  <span>Create Account & Launch POS</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Bottom Login Link */}
        <div className="bottom-meta">
          <span>Already have a ShopSavy account?</span>{" "}
          <Link href="/login" className="login-link">
            Sign In Here →
          </Link>
        </div>
      </div>

      <style jsx>{`
        .signup-wrapper {
          min-height: 100vh;
          background-color: var(--bg-app, #090d16);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
        }

        .signup-container {
          max-width: 440px;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .brand-header {
          text-align: center;
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .logo-link {
          display: inline-block;
          margin-bottom: 12px;
          transition: transform 0.15s ease;
        }

        .logo-link:hover {
          transform: scale(1.05);
        }

        .signup-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main, #f8fafc);
          letter-spacing: -0.5px;
        }

        .signup-subtitle {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          margin-top: 4px;
          max-width: 340px;
        }

        .signup-card {
          width: 100%;
          padding: 28px 24px;
          border-radius: 16px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2);
        }

        .error-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          padding: 10px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 18px;
        }

        :global([data-theme="dark"]) .error-banner {
          background: #450a0a;
          border-color: #7f1d1d;
          color: #fca5a5;
        }

        .signup-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .field-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-body, #cbd5e1);
        }

        .input-icon-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon-wrapper :global(svg) {
          position: absolute;
          left: 12px;
          pointer-events: none;
        }

        .custom-signup-input {
          padding-left: 38px !important;
          height: 42px;
          font-size: 14px;
        }

        .btn-submit-signup {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: #ffffff;
          border: none;
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.35);
          margin-top: 4px;
        }

        .btn-submit-signup:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.45);
        }

        .btn-submit-signup:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .bottom-meta {
          margin-top: 20px;
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
        }

        .login-link {
          color: #818cf8;
          font-weight: 700;
          text-decoration: none;
        }

        .login-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
