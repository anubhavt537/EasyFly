"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Lock, UserCheck, Clock } from "lucide-react";
import { submitQuoteAction } from "@/app/actions/quote";
import { QuoteSubmissionResult } from "@/lib/types";
import { useAuth } from "@/lib/context/AuthContext";

export function QuoteForm() {
  const { user, openAuthModal } = useAuth();
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [service, setService] = useState("Air Freight");
  const [shippingFrom, setShippingFrom] = useState("");
  const [shippingTo, setShippingTo] = useState("");
  const [weight, setWeight] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QuoteSubmissionResult | null>(null);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name);
      if (!workEmail) setWorkEmail(user.email);
    }
  }, [user]);

  function validate() {
    const errors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!workEmail.trim() || !emailRegex.test(workEmail.trim())) {
      errors.workEmail = "Please enter a valid work email.";
    }
    if (!shippingFrom.trim()) {
      errors.shippingFrom = "Origin city or port is required.";
    }
    if (!shippingTo.trim()) {
      errors.shippingTo = "Destination city or port is required.";
    }
    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!user) {
      openAuthModal(
        "login",
        "Please sign in or create an account to submit your quote request."
      );
      return;
    }

    if (!validate()) return;

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("workEmail", workEmail);
    formData.append("service", service);
    formData.append("shippingFrom", shippingFrom);
    formData.append("shippingTo", shippingTo);
    if (weight) formData.append("weight", weight);

    try {
      const res = await submitQuoteAction(null, formData);
      setResult(res);
      if (res.success) {
        // Reset form inputs
        setFullName("");
        setWorkEmail("");
        setShippingFrom("");
        setShippingTo("");
        setWeight("");
        setClientErrors({});
      }
    } catch {
      setResult({
        success: false,
        message: "An unexpected network error occurred. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-[28px] p-6 sm:p-8 shadow-2xl border border-slate-100 text-slate-800">
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
          Get your free quote
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 font-normal">
          Guaranteed upfront pricing within 60 minutes.
        </p>
      </div>

      {result?.success ? (
        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3 animate-in fade-in duration-300">
          <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-emerald-900">
            Quote Request Confirmed!
          </h4>
          <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
            {result.message}
          </p>
          {result.quoteId && (
            <div className="inline-block px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 font-mono font-bold text-xs">
              Quote Ref: {result.quoteId}
            </div>
          )}

          {/* Sales reach-out banner */}
          <div className="mt-3 p-4 rounded-2xl bg-orange-50 border border-orange-200 text-left space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#ff7824] text-white flex items-center justify-center shrink-0 shadow-sm shadow-orange-500/20">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs sm:text-sm font-bold text-[#0a1633] leading-tight">
                  To know more further, please contact us.
                </h5>
                <p className="text-[11px] text-slate-600 mt-0.5">
                  Our sales team will reach out to you within 30 mins to confirm details.
                </p>
              </div>
            </div>
            <Link
              href={`/contact?from=${encodeURIComponent(shippingFrom)}&to=${encodeURIComponent(
                shippingTo
              )}&service=${encodeURIComponent(service)}#contact-form`}
              className="w-full py-2.5 px-4 btn-orange-glow text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow"
            >
              <span>Contact Sales Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setResult(null)}
              className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
            >
              Submit another quote request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Auth Notice Banner */}
          {user ? (
            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Signed in as <strong>{user.name}</strong> ({user.email})
                </span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Verified
              </span>
            </div>
          ) : (
            <div className="px-3.5 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-orange-500 shrink-0" />
                <span>
                  <strong>Client Sign-in Required:</strong> Log in or register before submitting quote.
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  openAuthModal(
                    "login",
                    "Please sign in or create an account to submit your quote request."
                  )
                }
                className="px-2.5 py-1 bg-white border border-orange-300 rounded-lg font-bold text-[11px] text-[#ff7824] hover:bg-orange-100/60 transition-colors shrink-0 cursor-pointer self-start sm:self-auto"
              >
                Sign In / Register
              </button>
            </div>
          )}

          {result && !result.success && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{result.message}</span>
            </div>
          )}

          {/* Full Name & Work Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="fullName"
                className="text-xs font-bold text-slate-700 block"
              >
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Cooper"
                className={`w-full px-4 py-2.5 bg-white border ${
                  clientErrors.fullName
                    ? "border-red-400 focus:ring-red-400"
                    : "border-sky-100 focus:border-orange-400 focus:ring-orange-400"
                } rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 transition-all shadow-sm`}
              />
              {clientErrors.fullName && (
                <p className="text-[11px] text-red-600 font-medium">
                  {clientErrors.fullName}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="workEmail"
                className="text-xs font-bold text-slate-700 block"
              >
                Work email
              </label>
              <input
                id="workEmail"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="you@company.com"
                className={`w-full px-4 py-2.5 bg-white border ${
                  clientErrors.workEmail
                    ? "border-red-400 focus:ring-red-400"
                    : "border-sky-100 focus:border-orange-400 focus:ring-orange-400"
                } rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 transition-all shadow-sm`}
              />
              {clientErrors.workEmail && (
                <p className="text-[11px] text-red-600 font-medium">
                  {clientErrors.workEmail}
                </p>
              )}
            </div>
          </div>

          {/* Service Dropdown */}
          <div className="space-y-1">
            <label
              htmlFor="service"
              className="text-xs font-bold text-slate-700 block"
            >
              Service
            </label>
            <div className="relative">
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-sky-100 rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-all appearance-none cursor-pointer shadow-sm pr-10"
              >
                <option value="Air Freight">Air Freight</option>
                <option value="Ocean Freight">Ocean Freight</option>
                <option value="Road & Rail">Road & Rail</option>
                <option value="Warehousing">Warehousing</option>
                <option value="Customs Brokerage">Customs Brokerage</option>
                <option value="Last-Mile Delivery">Last-Mile Delivery</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-blue-600 text-xs">
                <svg
                  className="w-4 h-4 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Shipping From & Shipping To */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="shippingFrom"
                className="text-xs font-bold text-slate-700 block"
              >
                Shipping from
              </label>
              <input
                id="shippingFrom"
                type="text"
                required
                value={shippingFrom}
                onChange={(e) => setShippingFrom(e.target.value)}
                placeholder="Rotterdam"
                className={`w-full px-4 py-2.5 bg-white border ${
                  clientErrors.shippingFrom
                    ? "border-red-400 focus:ring-red-400"
                    : "border-sky-100 focus:border-orange-400 focus:ring-orange-400"
                } rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 transition-all shadow-sm`}
              />
              {clientErrors.shippingFrom && (
                <p className="text-[11px] text-red-600 font-medium">
                  {clientErrors.shippingFrom}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="shippingTo"
                className="text-xs font-bold text-slate-700 block"
              >
                Shipping to
              </label>
              <input
                id="shippingTo"
                type="text"
                required
                value={shippingTo}
                onChange={(e) => setShippingTo(e.target.value)}
                placeholder="Chicago"
                className={`w-full px-4 py-2.5 bg-white border ${
                  clientErrors.shippingTo
                    ? "border-red-400 focus:ring-red-400"
                    : "border-sky-100 focus:border-orange-400 focus:ring-orange-400"
                } rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 transition-all shadow-sm`}
              />
              {clientErrors.shippingTo && (
                <p className="text-[11px] text-red-600 font-medium">
                  {clientErrors.shippingTo}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#ff9944] to-[#ff781d] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50 shadow-lg shadow-orange-500/25 hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Send my request</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
