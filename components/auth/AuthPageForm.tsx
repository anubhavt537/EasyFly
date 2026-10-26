"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Mail,
  Lock,
  User,
  Building,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { useAuth, DEMO_USER } from "@/lib/context/AuthContext";

interface AuthPageFormProps {
  initialMode: "login" | "register";
}

export function AuthPageForm({ initialMode }: AuthPageFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/dashboard";

  const { login, register, user } = useAuth();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  const handleDemoLogin = async () => {
    setLoading(true);
    setError(null);
    setEmail(DEMO_USER.email);
    setPassword("DemoPass123!");
    const res = await login(DEMO_USER.email, "DemoPass123!");
    setLoading(false);
    if (res.success) {
      setSuccessMsg("Welcome back, Marcus! Redirecting to client portal...");
      setTimeout(() => {
        router.push(redirectTarget);
      }, 700);
    } else {
      setError(res.error || "Failed to log in with demo account.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      if (mode === "login") {
        const res = await login(email, password);
        if (res.success) {
          setSuccessMsg("Authentication successful! Redirecting to dashboard...");
          setTimeout(() => {
            router.push(redirectTarget);
          }, 700);
        } else {
          setError(res.error || "Invalid email or password.");
        }
      } else {
        const res = await register({
          name,
          email,
          password,
          company,
        });
        if (res.success) {
          setSuccessMsg("Shipper account created! Redirecting to dashboard...");
          setTimeout(() => {
            router.push(redirectTarget);
          }, 700);
        } else {
          setError(res.error || "Failed to register account.");
        }
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200 text-center space-y-5 animate-in fade-in">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
            Currently Signed In
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-2">
            Welcome back, {user.name}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Logged in as <strong className="text-slate-800">{user.email}</strong>
          </p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard"
            className="px-6 py-3 btn-orange-glow font-bold text-sm inline-flex items-center justify-center gap-2"
          >
            <span>Open Client Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-sm"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
      {/* Top Header */}
      <div className="bg-[#0a1633] text-white px-6 sm:px-8 py-6 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-orange-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-white">
              {mode === "login" ? "Sign In to Client Portal" : "Register Freight Account"}
            </h2>
            <p className="text-xs text-blue-200/80 mt-1">
              Access real-time cargo telematics, instant quotes & tracking
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#FD7D20] flex items-center justify-center text-white shadow-md shadow-[#FD7D20]/30 shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-white"
            >
              <path
                d="M3 11.5L20 4L13 21L10 14L3 11.5Z"
                fill="currentColor"
                fillOpacity="0.95"
              />
              <path
                d="M10 14L13 21L20 4L10 14Z"
                fill="#ffffff"
                fillOpacity="0.35"
              />
              <path
                d="M10 14L20 4"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="px-6 sm:px-8 pt-4 pb-2 bg-slate-50 border-b border-slate-200/80 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setError(null);
            setSuccessMsg(null);
          }}
          className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
            mode === "login"
              ? "bg-white text-[#0a1633] shadow-sm border border-slate-200"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setError(null);
            setSuccessMsg(null);
          }}
          className={`flex-1 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${
            mode === "register"
              ? "bg-white text-[#0a1633] shadow-sm border border-slate-200"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          Create Account
        </button>
      </div>

      <div className="p-6 sm:p-8 space-y-4">
        {/* Fast Evaluation Demo Banner */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-orange-50 to-blue-50 border border-orange-200/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-slate-700">
            <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block leading-tight">One-Click Testing</span>
              <span className="text-[11px] text-slate-500">Sign in instantly as Marcus Vance</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="px-3.5 py-1.5 rounded-lg bg-[#0a1633] hover:bg-[#122452] text-white text-xs font-bold transition-all shadow-sm shrink-0 cursor-pointer disabled:opacity-50"
          >
            Demo Sign-in
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="font-medium">{successMsg}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">
                  Full Name <span className="text-orange-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Elena Rostova"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 block">
                  Company / Organization
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Baltic Ocean Freight LLC"
                    className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 block">
              Business Email <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="shipper@company.com"
                className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 block">
                Password <span className="text-orange-500">*</span>
              </label>
              {mode === "login" && (
                <button
                  type="button"
                  onClick={() => alert("Password reset link will be sent to your registered email.")}
                  className="text-xs text-orange-600 hover:underline font-semibold"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "login" ? "Enter your password" : "At least 6 characters"}
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === "login" ? (
            <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-orange-500 focus:ring-orange-400 w-3.5 h-3.5 accent-orange-500"
                />
                <span>Remember me for 30 days</span>
              </label>
            </div>
          ) : (
            <div className="text-[11px] text-slate-500 leading-relaxed pt-1">
              By creating an account, you agree to the{" "}
              <Link href="/terms" className="text-orange-600 hover:underline font-semibold">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-orange-600 hover:underline font-semibold">
                Privacy Policy
              </Link>
              .
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 btn-orange-glow font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>{mode === "login" ? "Sign In to Account" : "Complete Registration"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-500 border-t border-slate-100">
          {mode === "login" ? (
            <p>
              Don’t have an account yet?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError(null);
                }}
                className="font-bold text-orange-600 hover:underline cursor-pointer"
              >
                Sign up for free
              </button>
            </p>
          ) : (
            <p>
              Already registered?{" "}
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                }}
                className="font-bold text-orange-600 hover:underline cursor-pointer"
              >
                Sign in to your account
              </button>
            </p>
          )}
        </div>
      </div>

      <div className="px-6 sm:px-8 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          Enterprise-grade TLS encryption
        </span>
        <Link href="/" className="hover:underline font-semibold text-slate-600">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
