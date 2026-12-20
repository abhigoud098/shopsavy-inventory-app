"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import InventoryBackdrop from "@/components/InventoryBackdrop";
import { useSignupMutation } from "@/frontend/lib/query/useAuth";

interface SignupFormValues {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  pin: string;
  password: string;
  shopName: string;
  storeName: string;
  gstin: string;
  address: string;
  invoicePrefix: string;
}

function Spinner() {
  return (
    <span className="inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
  );
}

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [showOptional, setShowOptional] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const signupMutation = useSignupMutation();

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<SignupFormValues>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      countryCode: "+91",
      phone: "",
      pin: "",
      password: "",
      shopName: "",
      storeName: "",
      gstin: "",
      address: "",
      invoicePrefix: "INV-",
    },
  });

  async function handleNextStep() {
    const valid = await trigger([
      "name",
      "pin",
      "countryCode",
      "phone",
      "email",
      "password",
    ]);
    if (valid) setStep(2);
  }

  async function onSubmit(values: SignupFormValues) {
    try {
      const data = await signupMutation.mutateAsync(values);
      if (!data?.success) {
        const msg =
          (Array.isArray(data?.error?.details) && data.error.details.join(", ")) ||
          data?.message ||
          (typeof data?.error === "string" ? data.error : null) ||
          "Registration failed.";
        toast.error(msg);
        return;
      }
      toast.success("Store registered successfully!");
      router.push("/login?registered=1");
    } catch (err: any) {
      const res = err?.response?.data;
      const details = Array.isArray(res?.error?.details)
        ? res.error.details.join(", ")
        : null;
      const msg =
        details ||
        (Array.isArray(res?.message) ? res.message.join(", ") : res?.message) ||
        (typeof res?.error === "string" ? res.error : null) ||
        err?.message ||
        "Registration failed. Please check your details.";
      toast.error(msg);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition";
  const labelCls = "block text-xs font-medium text-slate-300 mb-1.5";
  const errCls = "mt-1 text-xs text-rose-300";

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-8">
      <InventoryBackdrop />
      <div className="relative z-10 w-full max-w-xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <Link href="/welcome" className="inline-flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30">
              S
            </div>
            <span className="font-bold text-white text-sm sm:text-base">
              ShopSavy Retail OS
            </span>
          </Link>
          <Link
            href="/login"
            className="text-xs sm:text-sm font-medium text-indigo-200 hover:text-white transition"
          >
            Already have an account? Sign in →
          </Link>
        </div>

        {/* Main Glass Card */}
        <div className="bg-slate-900/75 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-6 sm:p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="inline-block rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-[11px] font-semibold">
                Step {step} of 2
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-8 rounded-full transition-all ${
                    step >= 1 ? "bg-indigo-500" : "bg-white/15"
                  }`}
                />
                <span
                  className={`h-1.5 w-8 rounded-full transition-all ${
                    step === 2 ? "bg-indigo-500" : "bg-white/15"
                  }`}
                />
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {step === 1 ? "Create Your Admin Account" : "Name Your Store"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {step === 1
                ? "Quickly set up your personal login details."
                : "Just your business name to get started—you can customize the rest anytime."}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off" className="space-y-4">
            {step === 1 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Full Name *</label>
                    <input
                      type="text"
                      placeholder="Enter full name"
                      {...register("name", {
                        required: "Full name is required",
                        minLength: { value: 2, message: "At least 2 characters" },
                      })}
                      className={inputCls}
                    />
                    {errors.name && <p className={errCls}>{errors.name.message}</p>}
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
                        required: "PIN is required",
                        pattern: {
                          value: /^\d{4,6}$/,
                          message: "PIN must be 4 to 6 digits",
                        },
                      })}
                      className={inputCls}
                    />
                    {errors.pin && <p className={errCls}>{errors.pin.message}</p>}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Phone Number *</label>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Country code"
                      {...register("countryCode")}
                      style={{ width: "108px", flexShrink: 0 }}
                      className="rounded-xl border border-white/15 bg-slate-950/80 px-2.5 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    >
                      <option value="+91">IN +91</option>
                      <option value="+1">US +1</option>
                      <option value="+44">UK +44</option>
                      <option value="+971">AE +971</option>
                      <option value="+65">SG +65</option>
                      <option value="+61">AU +61</option>
                      <option value="+49">DE +49</option>
                    </select>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      {...register("phone", {
                        required: "Phone number is required",
                        minLength: { value: 8, message: "Enter a valid phone number" },
                      })}
                      className={`${inputCls} flex-1 min-w-0`}
                    />
                  </div>
                  {errors.phone && <p className={errCls}>{errors.phone.message}</p>}
                </div>

                <div>
                  <label className={labelCls}>Email Address *</label>
                  <input
                    type="email"
                    readOnly={!unlocked}
                    onFocus={() => setUnlocked(true)}
                    autoComplete="one-time-code"
                    placeholder="name@company.com"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                    className={inputCls}
                  />
                  {errors.email && <p className={errCls}>{errors.email.message}</p>}
                </div>

                <div>
                  <label className={labelCls}>Password (min 6 chars) *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      readOnly={!unlocked}
                      onFocus={() => setUnlocked(true)}
                      autoComplete="one-time-code"
                      placeholder="Create a strong password"
                      {...register("password", {
                        required: "Password is required",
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
                  {errors.password && <p className={errCls}>{errors.password.message}</p>}
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer mt-2"
                >
                  Continue to Store Setup →
                </button>
              </>
            ) : (
              <>
                <div>
                  <label className={labelCls}>Shop / Business Name *</label>
                  <input
                    type="text"
                    placeholder="Enter business name"
                    {...register("shopName", {
                      required: "Shop / Business name is required",
                      minLength: { value: 2, message: "At least 2 characters" },
                    })}
                    className={inputCls}
                  />
                  {errors.shopName && <p className={errCls}>{errors.shopName.message}</p>}
                </div>

                <div>
                  <label className={labelCls}>Primary Branch Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Main Branch"
                    {...register("storeName")}
                    className={inputCls}
                  />
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setShowOptional((v) => !v)}
                    className="text-xs font-medium text-indigo-300 hover:text-white transition cursor-pointer"
                  >
                    {showOptional
                      ? "− Hide optional GSTIN, prefix & address"
                      : "+ Add optional GSTIN, invoice prefix & address"}
                  </button>
                </div>

                {showOptional && (
                  <div className="space-y-3 pt-1 border-t border-white/10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div>
                        <label className={labelCls}>GSTIN</label>
                        <input
                          type="text"
                          placeholder="Enter GSTIN"
                          {...register("gstin")}
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Invoice Prefix</label>
                        <input
                          type="text"
                          placeholder="INV-"
                          {...register("invoicePrefix")}
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Shop Address</label>
                      <input
                        type="text"
                        placeholder="Enter store address"
                        {...register("address")}
                        className={inputCls}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-200 transition cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={signupMutation.isPending}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer"
                  >
                    {signupMutation.isPending && <Spinner />}
                    <span>
                      {signupMutation.isPending
                        ? "Creating Store..."
                        : "Complete Registration →"}
                    </span>
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
