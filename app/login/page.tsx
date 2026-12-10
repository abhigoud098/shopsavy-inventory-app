"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import InventoryBackdrop from "@/components/InventoryBackdrop";
import {
  useLoginMutation,
  useStaffLoginMutation,
} from "@/frontend/lib/query/useAuth";

interface LoginFormValues {
  identifier: string;
  password: string;
  staffPhone: string;
  staffPin: string;
}

function Spinner() {
  return (
    <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered") === "1";
  const redirectTo = searchParams.get("redirect") || "/";

  const [mode, setMode] = useState<"admin" | "staff">("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const loginMutation = useLoginMutation();
  const staffLoginMutation = useStaffLoginMutation();

  useEffect(() => {
    if (registered) {
      toast.success("Account & shop registered! Please sign in.");
    }
  }, [registered]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { identifier: "", password: "", staffPhone: "", staffPin: "" },
  });

  async function onSubmit(values: LoginFormValues) {
    try {
      if (mode === "staff") {
        const data = await staffLoginMutation.mutateAsync({
          phone: values.staffPhone,
          pin: values.staffPin,
        });
        if (!data?.success) {
          toast.error(data?.error || "Invalid phone or PIN");
          return;
        }
        toast.success(`Signed in as ${data.user?.role || "Staff"}!`);
        router.push(data.redirectTo || "/");
        router.refresh();
        return;
      }

      const data = await loginMutation.mutateAsync({
        identifier: values.identifier,
        password: values.password,
      });
      if (!data?.success) {
        toast.error(data?.error || "Invalid credentials");
        return;
      }
      toast.success("Signed in successfully!");
      router.push(redirectTo);
      router.refresh();
    } catch (err: any) {
      toast.error(
        err?.response?.data?.error ||
          (mode === "staff"
            ? "Invalid phone number or staff PIN."
            : "Invalid email/phone or password.")
      );
    }
  }

  return (
    <div className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <InventoryBackdrop />

      {/* Left SaaS Brand Showcase */}
      <div className="relative z-10 hidden lg:flex flex-col justify-between p-12 text-white border-r border-white/10 bg-slate-950/35 backdrop-blur-sm">
        <div>
          <Link href="/welcome" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/30">
              S
            </div>
            <div>
              <div className="font-bold text-lg leading-tight">ShopSavy</div>
              <div className="text-xs text-indigo-200">Retail Operating System</div>
            </div>
          </Link>
        </div>

        <div className="max-w-md space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-medium text-indigo-200 border border-indigo-400/30">
            Cloud Retail Platform
          </div>
          <h2 className="text-3xl font-bold leading-snug">
            Run your entire retail store from one unified command center.
          </h2>
          <p className="text-indigo-100/80 text-sm leading-relaxed">
            High-speed POS billing, real-time inventory ledgers, Udhar credit
            tracking, supplier purchase orders, and GST reports—all in one
            streamlined workspace.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl bg-white/10 p-4 border border-white/15 backdrop-blur">
              <div className="text-lg font-bold">Fast POS</div>
              <div className="text-xs text-indigo-200">Billing &amp; Receipts</div>
            </div>
            <div className="rounded-xl bg-white/10 p-4 border border-white/15 backdrop-blur">
              <div className="text-lg font-bold">Live Stock</div>
              <div className="text-xs text-indigo-200">Multi-Store Sync</div>
            </div>
          </div>
        </div>

        <div className="text-xs text-indigo-200 flex items-center justify-between">
          <span>© {new Date().getFullYear()} ShopSavy Retail OS</span>
          <Link href="/welcome" className="hover:text-white transition">
            View Product Tour →
          </Link>
        </div>
      </div>

      {/* Right Dark Glass Sign In Form */}
      <div className="relative z-10 flex items-center justify-center px-6 py-8">
        <div className="w-full max-w-md bg-slate-900/75 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-7 sm:p-8">
          <div className="mb-6">
            <div className="lg:hidden inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center font-bold">
                S
              </div>
              <span className="font-bold text-white">ShopSavy Retail OS</span>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              {mode === "admin" ? "Admin Sign In" : "Staff PIN Sign In"}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              {mode === "admin"
                ? "Sign in with your registered email or phone number"
                : "Enter your phone number and PIN assigned by the Owner"}
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-950/70 p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setMode("admin")}
              className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "admin"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Admin (Password)
            </button>
            <button
              type="button"
              onClick={() => setMode("staff")}
              className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "staff"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Staff (PIN)
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off" className="space-y-4">
            {mode === "admin" ? (
              <>
                <div>
                  <label
                    htmlFor="identifier"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="identifier"
                    type="text"
                    readOnly={!unlocked}
                    onFocus={() => setUnlocked(true)}
                    autoComplete="one-time-code"
                    placeholder="name@company.com or phone number"
                    {...register("identifier", {
                      required: mode === "admin" ? "Email or phone is required" : false,
                    })}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                  />
                  {errors.identifier && (
                    <p className="mt-1 text-xs text-rose-300">{errors.identifier.message}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="password"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Password
                    </label>
                    <Link
                      href="/forgot-password"
                      className="text-xs font-medium text-indigo-300 hover:text-white transition"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      readOnly={!unlocked}
                      onFocus={() => setUnlocked(true)}
                      autoComplete="one-time-code"
                      placeholder="Enter your password"
                      {...register("password", {
                        required: mode === "admin" ? "Password is required" : false,
                      })}
                      className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 pr-16 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-300 hover:text-white cursor-pointer"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-xs text-rose-300">{errors.password.message}</p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div>
                  <label
                    htmlFor="staffPhone"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Staff Phone Number
                  </label>
                  <input
                    id="staffPhone"
                    type="tel"
                    readOnly={!unlocked}
                    onFocus={() => setUnlocked(true)}
                    autoComplete="one-time-code"
                    placeholder="Enter registered phone number"
                    {...register("staffPhone", {
                      required: mode === "staff" ? "Phone number is required" : false,
                    })}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                  />
                  {errors.staffPhone && (
                    <p className="mt-1 text-xs text-rose-300">{errors.staffPhone.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="staffPin"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Staff PIN (4-6 digits)
                  </label>
                  <input
                    id="staffPin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    readOnly={!unlocked}
                    onFocus={() => setUnlocked(true)}
                    autoComplete="one-time-code"
                    placeholder="Enter PIN given by Owner"
                    {...register("staffPin", {
                      required: mode === "staff" ? "PIN is required" : false,
                      pattern: {
                        value: /^\d{4,6}$/,
                        message: "PIN must be 4 to 6 digits",
                      },
                    })}
                    className="w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
                  />
                  {errors.staffPin && (
                    <p className="mt-1 text-xs text-rose-300">{errors.staffPin.message}</p>
                  )}
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loginMutation.isPending || staffLoginMutation.isPending}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer"
            >
              {(loginMutation.isPending || staffLoginMutation.isPending) && <Spinner />}
              <span>
                {loginMutation.isPending || staffLoginMutation.isPending
                  ? "Signing in..."
                  : mode === "admin"
                  ? "Sign In to Dashboard"
                  : "Sign In with Staff PIN"}
              </span>
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2 text-center text-sm text-slate-300">
            <div>
              New store?{" "}
              <Link
                href="/signup"
                className="font-semibold text-indigo-300 hover:text-white transition"
              >
                Register your shop &amp; admin account
              </Link>
            </div>
            <Link
              href="/welcome"
              className="text-xs text-slate-400 hover:text-slate-200 transition"
            >
              ← Back to Landing Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
          <div className="h-10 w-10 rounded-full border-4 border-indigo-500/30 border-t-indigo-400 animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
