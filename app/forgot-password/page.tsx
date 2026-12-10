"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import InventoryBackdrop from "@/components/InventoryBackdrop";
import { useForgotPasswordMutation } from "@/frontend/lib/query/useAuth";

interface ForgotPasswordValues {
  identifier: string;
  pin: string;
  newPassword: string;
  confirmPassword: string;
}

function Spinner() {
  return (
    <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
  );
}

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const forgotMutation = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    defaultValues: {
      identifier: "",
      pin: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: ForgotPasswordValues) {
    try {
      const data = await forgotMutation.mutateAsync({
        identifier: values.identifier,
        pin: values.pin,
        newPassword: values.newPassword,
      });
      if (!data?.success) {
        toast.error(data?.error || "Unable to reset password.");
        return;
      }
      toast.success("Password reset successfully! Please sign in.");
      router.push("/login");
    } catch (err: any) {
      toast.error(
        err?.response?.data?.error || "Invalid account details or Admin PIN."
      );
    }
  }

  const inputCls =
    "w-full rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition";
  const labelCls = "block text-xs font-medium text-slate-300 mb-1.5";
  const errCls = "mt-1 text-xs text-rose-300";

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-8">
      <InventoryBackdrop />
      <div className="relative z-10 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <Link href="/welcome" className="inline-flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30">
              S
            </div>
            <span className="font-bold text-white text-sm">ShopSavy Retail OS</span>
          </Link>
          <Link
            href="/login"
            className="text-xs font-medium text-indigo-200 hover:text-white transition"
          >
            ← Back to Sign In
          </Link>
        </div>

        <div className="bg-slate-900/75 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-6 sm:p-8">
          <div className="mb-6">
            <span className="inline-block rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-[11px] font-semibold mb-2">
              Account Recovery
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Reset Admin Password
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Verify your registered email/phone and 4-6 digit Admin PIN.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off" className="space-y-4">
            <div>
              <label className={labelCls}>Email or Phone *</label>
              <input
                type="text"
                readOnly={!unlocked}
                onFocus={() => setUnlocked(true)}
                autoComplete="one-time-code"
                placeholder="name@company.com or phone number"
                {...register("identifier", {
                  required: "Email or phone is required",
                })}
                className={inputCls}
              />
              {errors.identifier && <p className={errCls}>{errors.identifier.message}</p>}
            </div>

            <div>
              <label className={labelCls}>Admin PIN (4-6 digits) *</label>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                readOnly={!unlocked}
                onFocus={() => setUnlocked(true)}
                autoComplete="one-time-code"
                placeholder="4-6 digit PIN"
                {...register("pin", {
                  required: "Admin PIN is required",
                  pattern: {
                    value: /^\d{4,6}$/,
                    message: "PIN must be 4 to 6 digits",
                  },
                })}
                className={inputCls}
              />
              {errors.pin && <p className={errCls}>{errors.pin.message}</p>}
            </div>

            <div>
              <label className={labelCls}>New Password (min 6 chars) *</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  readOnly={!unlocked}
                  onFocus={() => setUnlocked(true)}
                  autoComplete="one-time-code"
                  placeholder="Enter new password"
                  {...register("newPassword", {
                    required: "New password is required",
                    minLength: { value: 6, message: "Minimum 6 characters" },
                  })}
                  className={`${inputCls} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-300 hover:text-white cursor-pointer"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.newPassword && <p className={errCls}>{errors.newPassword.message}</p>}
            </div>

            <div>
              <label className={labelCls}>Confirm New Password *</label>
              <input
                type={showPassword ? "text" : "password"}
                readOnly={!unlocked}
                onFocus={() => setUnlocked(true)}
                autoComplete="one-time-code"
                placeholder="Re-enter new password"
                {...register("confirmPassword", {
                  required: "Please confirm your new password",
                  validate: (val) =>
                    val === watch("newPassword") || "Passwords do not match",
                })}
                className={inputCls}
              />
              {errors.confirmPassword && (
                <p className={errCls}>{errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={forgotMutation.isPending}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer mt-2"
            >
              {forgotMutation.isPending && <Spinner />}
              <span>
                {forgotMutation.isPending ? "Resetting..." : "Reset Password →"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
