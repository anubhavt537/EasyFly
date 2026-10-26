"use client";

import React, { useState } from "react";
import { QuotationItem } from "./types";
import {
  Zap,
  CheckCircle2,
  Clock,
  RotateCcw,
  Plane,
  Ship,
  Truck,
  Warehouse,
  ArrowRight,
  ShieldCheck,
  FileText,
  ExternalLink,
  Sparkles,
  Package,
} from "lucide-react";

interface FinalQuotationCardProps {
  quotations: QuotationItem[];
  onFinalize: (quoteId: string) => void;
  finalizingQuoteId: string | null;
  onViewDetails: (quotation: QuotationItem) => void;
  onTrackWaybill?: (waybillId: string) => void;
  onOpenFullTable?: () => void;
}

export function FinalQuotationCard({
  quotations,
  onFinalize,
  finalizingQuoteId,
  onViewDetails,
  onTrackWaybill,
  onOpenFullTable,
}: FinalQuotationCardProps) {
  const [activeQuoteId, setActiveQuoteId] = useState<string>(
    quotations[0]?.id || "QT-2026-9041"
  );

  const activeQuote =
    quotations.find((q) => q.id === activeQuoteId) || quotations[0];

  if (!activeQuote) return null;

  const isFinalized = activeQuote.status === "Finalized";
  const isFinalizing = finalizingQuoteId === activeQuote.id;

  const getModeIcon = (mode: string) => {
    const lower = mode.toLowerCase();
    if (lower.includes("air")) return <Plane className="w-4 h-4 text-blue-500" />;
    if (lower.includes("ocean")) return <Ship className="w-4 h-4 text-cyan-600" />;
    if (lower.includes("road") || lower.includes("rail"))
      return <Truck className="w-4 h-4 text-orange-500" />;
    return <Warehouse className="w-4 h-4 text-purple-500" />;
  };

  const pendingCount = quotations.filter((q) => q.status === "Ready to Finalize").length;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm relative overflow-hidden space-y-6">
      {/* Top Ambient Glow / Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-100 text-[#ff7824] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>Final Rate Quotation</span>
            </span>
            {pendingCount > 0 ? (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                {pendingCount} Pending Finalization
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                All Finalized
              </span>
            )}
            <span className="text-xs text-slate-400 font-mono">
              Quote Ref: {activeQuote.id}
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-[#0a1633] tracking-tight mt-1.5">
            Final Commercial Quotation &amp; Instant Booking
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Confirmed freight rates prepared by your operations desk. Review guaranteed terms and finalize your booking with a single click.
          </p>
        </div>

        {/* Multi-Quote Switcher Pills (if more than 1) */}
        {quotations.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl self-start">
            {quotations.map((q) => {
              const active = q.id === activeQuote.id;
              const ready = q.status === "Ready to Finalize";
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveQuoteId(q.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? "bg-white text-[#0a1633] shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {getModeIcon(q.mode)}
                  <span>{q.id}</span>
                  {ready && (
                    <span className="w-2 h-2 rounded-full bg-[#ff7824]" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Quotation Showcase Panel */}
      <div
        className="rounded-2xl p-5 sm:p-6 text-slate-900 border transition-all"
        style={{
          background: isFinalized
            ? "linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)"
            : "linear-gradient(135deg, #fffaf5 0%, #ffffff 100%)",
          borderColor: isFinalized ? "#bbf7d0" : "#fed7aa",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Route & Flight/Vessel Details */}
          <div className="lg:col-span-7 space-y-4">
            {/* Route visual header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  ORIGIN GATEWAY
                </span>
                <span className="text-base sm:text-lg font-black text-[#0a1633] block mt-0.5">
                  {activeQuote.origin}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  Direct departure hub
                </span>
              </div>

              <div className="flex sm:flex-col items-center justify-center gap-1 px-2 shrink-0">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-[#ff7824] flex items-center justify-center">
                  {getModeIcon(activeQuote.mode)}
                </div>
                <span className="text-[10px] font-bold text-slate-500 hidden sm:block">
                  {activeQuote.transitTime}
                </span>
              </div>

              <div className="flex-1 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">
                  DESTINATION PORT
                </span>
                <span className="text-base sm:text-lg font-black text-[#0a1633] block mt-0.5">
                  {activeQuote.destination}
                </span>
                <span className="text-[11px] text-slate-500 font-medium">
                  Customs &amp; delivery gateway
                </span>
              </div>
            </div>

            {/* Cargo Specs & Carrier Line */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100">
                <span className="text-slate-400 font-semibold block text-[11px]">
                  Carrier &amp; Vessel
                </span>
                <span className="font-bold text-slate-900 truncate block mt-0.5">
                  {activeQuote.carrier}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100">
                <span className="text-slate-400 font-semibold block text-[11px]">
                  Chargeable Weight
                </span>
                <span className="font-bold text-slate-900 block mt-0.5">
                  {activeQuote.weight}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100">
                <span className="text-slate-400 font-semibold block text-[11px]">
                  Volume / Container
                </span>
                <span className="font-bold text-slate-900 block mt-0.5">
                  {activeQuote.volume}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/80 border border-slate-100">
                <span className="text-slate-400 font-semibold block text-[11px]">
                  Rate Guarantee
                </span>
                <span className="font-bold text-emerald-700 block mt-0.5">
                  Till {activeQuote.validUntil}
                </span>
              </div>
            </div>

            {/* Commodity description */}
            <div className="text-xs text-slate-600 bg-white/60 p-3 rounded-xl border border-slate-100/80">
              <span className="font-bold text-slate-800">Declared Commodity:</span>{" "}
              {activeQuote.commodity} • <em>&ldquo;{activeQuote.notes}&rdquo;</em>
            </div>
          </div>

          {/* Right Column: Pricing Box & THE FINALIZE BUTTON */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                All-Inclusive Guaranteed Rate
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  isFinalized
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-orange-100 text-[#ff7824]"
                }`}
              >
                {isFinalized ? "Confirmed & Booked" : "Fixed Pricing"}
              </span>
            </div>

            {/* Price Callout */}
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-black text-[#0a1633] tracking-tight font-mono">
                  ${activeQuote.totalRate.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
                <span className="text-sm font-bold text-slate-500">
                  {activeQuote.currency}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Zero hidden surcharges • Direct port-to-door contract rate
              </span>
            </div>

            {/* Breakdown Chips */}
            <div className="grid grid-cols-2 gap-1.5 text-[11px] text-slate-600 pt-1">
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span>Base Linehaul:</span>
                <strong className="text-slate-800 font-mono">${activeQuote.baseRate.toLocaleString()}</strong>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span>Fuel (FSC/BAF):</span>
                <strong className="text-slate-800 font-mono">${activeQuote.fuelSurcharge.toLocaleString()}</strong>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span>Terminal (THC):</span>
                <strong className="text-slate-800 font-mono">${activeQuote.handlingFee.toLocaleString()}</strong>
              </div>
              <div className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50">
                <span>Customs Filing:</span>
                <strong className="text-slate-800 font-mono">${activeQuote.customsFee.toLocaleString()}</strong>
              </div>
            </div>

            {/* ============================================================= */}
            {/* THE ONE-CLICK FINALIZE BUTTON                                 */}
            {/* ============================================================= */}
            <div className="pt-2 space-y-2">
              {!isFinalized ? (
                <button
                  type="button"
                  onClick={() => onFinalize(activeQuote.id)}
                  disabled={isFinalizing}
                  className="w-full py-3.5 px-6 rounded-xl btn-orange-glow text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-orange-500/30 transition-all active:scale-[0.99]"
                >
                  {isFinalizing ? (
                    <>
                      <RotateCcw className="w-4 h-4 animate-spin" />
                      <span>Finalizing Booking &amp; Generating Waybill...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Finalize &amp; Book Shipment Just Now</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="space-y-2">
                  <div className="w-full py-3 px-4 rounded-xl bg-emerald-600 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Finalized ✓ Booked on {activeQuote.carrier.split(" ")[0]}
                    </span>
                  </div>

                  {activeQuote.assignedWaybill && (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                      <span className="text-emerald-800 font-semibold">
                        Assigned Waybill: <strong>{activeQuote.assignedWaybill}</strong>
                      </span>
                      {onTrackWaybill && (
                        <button
                          type="button"
                          onClick={() => onTrackWaybill(activeQuote.assignedWaybill!)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <Package className="w-3 h-3" />
                          <span>Track</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* View Full Contract & Specs Link */}
              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => onViewDetails(activeQuote)}
                  className="font-bold text-slate-600 hover:text-[#ff7824] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#ff7824]" />
                  <span>View Itemized Quote Breakdown</span>
                </button>

                {onOpenFullTable && (
                  <button
                    type="button"
                    onClick={onOpenFullTable}
                    className="text-slate-500 hover:text-slate-800 text-[11px] font-semibold cursor-pointer"
                  >
                    All Quotes Archive →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
