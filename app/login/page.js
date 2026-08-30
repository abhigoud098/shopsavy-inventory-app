// app/login/page.js - Modern Retail Merchant Login
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Icons from "@/components/Icons";

export default function Login() {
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
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const response = await res.json();
      if (response.success) {
        localStorage.setItem("number", response.user.number);
        router.push("/");
      } else {
        setErrorMsg(response.error || "Invalid mobile number or password. Please try again.");
      }
    } catch (err) {
      setErrorMsg("Connection error. Please try again or use Instant Demo mode.");
    }
  };

  const handleQuickDemo = () => {
    localStorage.setItem("number", "9876543210");
    router.push("/");
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        {/* Brand Header */}
        <div className="brand-header">
          <Link href="/welcome" className="logo-link">
            <Icons.Logo size={44} />
          </Link>
          <h1 className="login-title">Sign In to ShopSavy</h1>
          <p className="login-subtitle">Enter your registered store credentials to access POS & registers</p>
        </div>

        {/* Login Card */}
        <div className="retail-card login-card">
          {errorMsg && (
            <div className="error-banner">
              <Icons.AlertTriangle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="login-form">
            <div className="field-group">
              <label className="field-label">Mobile Number</label>
              <div className="input-icon-wrapper">
                <Icons.Phone size={18} color="#64748b" />
                <input
                  placeholder="e.g. 9876543210"
                  className="form-input custom-login-input"
                  type="tel"
                  autoFocus
                  {...register("number", { required: "Mobile number is required" })}
                />
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Shop Password</label>
              <div className="input-icon-wrapper">
                <Icons.Lock size={18} color="#64748b" />
                <input
                  placeholder="••••••••"
                  className="form-input custom-login-input"
                  type="password"
                  {...register("pass", { required: "Password is required" })}
                />
              </div>
            </div>

            <button type="submit" className="btn-submit-login" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Icons.Spinner size={18} color="#ffffff" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <Icons.LogIn size={18} />
                  <span>Sign In to Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Divider */}
          <div className="divider-row">
            <span>or explore without login</span>
          </div>

          <button type="button" onClick={handleQuickDemo} className="btn-demo-quick">
            <Icons.Sparkles size={18} color="#818cf8" />
            <span>Launch Live Demo Store (Instant Access)</span>
          </button>
        </div>

        {/* Bottom Signup Link */}
        <div className="bottom-meta">
          <span>New to ShopSavy?</span>{" "}
          <Link href="/signup" className="signup-link">
            Create an Account →
          </Link>
        </div>
      </div>

      <style jsx>{`
        .login-wrapper {
          min-height: 100vh;
          background-color: var(--bg-app, #090d16);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
        }

        .login-container {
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

        .login-title {
          font-size: 24px;
          font-weight: 800;
          color: var(--text-main, #f8fafc);
          letter-spacing: -0.5px;
        }

        .login-subtitle {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          margin-top: 4px;
          max-width: 320px;
        }

        .login-card {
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

        .login-form {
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

        .custom-login-input {
          padding-left: 38px !important;
          height: 42px;
          font-size: 14px;
        }

        .btn-submit-login {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
          color: #ffffff;
          border: none;
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.35);
          margin-top: 4px;
        }

        .btn-submit-login:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(79, 70, 229, 0.45);
        }

        .btn-submit-login:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .divider-row {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 20px 0 16px;
          color: var(--text-muted, #64748b);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .divider-row::before,
        .divider-row::after {
          content: "";
          flex: 1;
          border-bottom: 1px solid var(--border-subtle, #374151);
        }

        .divider-row span {
          padding: 0 10px;
        }

        .btn-demo-quick {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          background: rgba(99, 102, 241, 0.08);
          border: 1px dashed rgba(99, 102, 241, 0.4);
          color: #818cf8;
          padding: 11px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-demo-quick:hover {
          background: rgba(99, 102, 241, 0.16);
          border-color: #6366f1;
        }

        .bottom-meta {
          margin-top: 20px;
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
        }

        .signup-link {
          color: #818cf8;
          font-weight: 700;
          text-decoration: none;
        }

        .signup-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}