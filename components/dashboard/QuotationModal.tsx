"use client";

import React from "react";
import { QuotationItem } from "./types";
import {
  X,
  Plane,
  Ship,
  Truck,
  Warehouse,
  CheckCircle2,
  Calendar,
  Clock,
  ShieldCheck,
  Zap,
  RotateCcw,
  Download,
  Printer,
  ArrowRight,
  Package,
} from "lucide-react";

interface QuotationModalProps {
  quotation: QuotationItem | null;
  onClose: () => void;
  onFinalize: (quoteId: string) => void;
  isFinalizing?: boolean;
}

export function QuotationModal({
  quotation,
  onClose,
  onFinalize,
  isFinalizing = false,
}: QuotationModalProps) {
  if (!quotation) return null;

  const isFinalized = quotation.status === "Finalized";

  const getModeIcon = (mode: string) => {
    const lower = mode.toLowerCase();
    if (lower.includes("air")) return <Plane className="w-4 h-4 text-blue-500" />;
    if (lower.includes("ocean")) return <Ship className="w-4 h-4 text-cyan-600" />;
    if (lower.includes("road") || lower.includes("rail"))
      return <Truck className="w-4 h-4 text-orange-500" />;
    return <Warehouse className="w-4 h-4 text-purple-500" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[92vh] overflow-y-auto space-y-6">
        {/* Header Action Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                isFinalized
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-orange-100 text-[#ff7824]"
              }`}
            >
              {isFinalized ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Quotation Finalized &amp; Booked</span>
                </>
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5" />
                  <span>Ready for Client Finalization</span>
                </>
              )}
            </span>
            <span className="text-xs text-slate-500 font-mono font-medium">
              Quote Ref #{quotation.id}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Print Specification"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quotation Specification */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              EASYFLY COMMERCIAL FREIGHT PROPOSAL
            </span>
            <h2 className="text-2xl font-black text-[#0a1633] tracking-tight mt-1">
              {quotation.origin} → {quotation.destination}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                {getModeIcon(quotation.mode)}
                <span>{quotation.mode}</span>
              </span>
              <span>•</span>
              <span>Carrier: <strong className="text-slate-800">{quotation.carrier}</strong></span>
              <span>•</span>
              <span>Valid Until: <strong className="text-slate-800">{quotation.validUntil}</strong></span>
            </div>
          </div>

          {/* Route & Cargo Specs Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
            <div className="space-y-2">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">
                Cargo Specifications
              </span>
              <div>
                <strong>Commodity:</strong> {quotation.commodity}
              </div>
              <div>
                <strong>Chargeable Weight:</strong> {quotation.weight}
              </div>
              <div>
                <strong>Volume / Container:</strong> {quotation.volume}
              </div>
              <div>
                <strong>Estimated Transit:</strong> {quotation.transitTime}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">
                Operations &amp; Security Desk
              </span>
              <div>
                <strong>Inquiry Reference:</strong> {quotation.inquiryRef || "Direct Proposal"}
              </div>
              <div>
                <strong>Customs Protocol:</strong> Pre-screened Automated EDI
              </div>
              <div>
                <strong>Service Level:</strong> Guaranteed Direct Space Allocation
              </div>
              {quotation.assignedWaybill && (
                <div className="text-emerald-700 font-bold">
                  Assigned Waybill: {quotation.assignedWaybill}
                </div>
              )}
            </div>
          </div>

          {/* Specialist Desk Notes */}
          <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 text-xs text-orange-950">
            <span className="font-bold block mb-1">Pricing Desk Specialist Notes:</span>
            <p className="leading-relaxed">&ldquo;{quotation.notes}&rdquo;</p>
          </div>

          {/* Itemized Cost Breakdown Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Rate Component</th>
                  <th className="py-3 px-4 text-right">Amount (USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">Base Linehaul Freight</div>
                    <div className="text-[11px] text-slate-500">
                      Standard slot capacity for {quotation.weight}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-slate-800">
                    ${quotation.baseRate.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">Fuel &amp; Security Surcharges (FSC/SSC)</div>
                    <div className="text-[11px] text-slate-500">IATA / Carrier index compliance</div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-slate-800">
                    ${quotation.fuelSurcharge.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">Terminal &amp; Ground Handling (THC)</div>
                    <div className="text-[11px] text-slate-500">Apron palletization &amp; scanning</div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-slate-800">
                    ${quotation.handlingFee.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-900">Customs Automated Brokerage Pre-Filing</div>
                    <div className="text-[11px] text-slate-500">Electronic export tariff classification</div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold text-slate-800">
                    ${quotation.customsFee.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              </tbody>
              <tfoot className="bg-slate-50 border-t border-slate-200">
                <tr className="bg-orange-50/50">
                  <td className="py-3.5 px-4 font-black text-slate-900 text-sm">
                    Guaranteed All-Inclusive Contract Rate:
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-black text-xl text-[#0a1633]">
                    ${quotation.totalRate.toLocaleString("en-US", { minimumFractionDigits: 2 })} USD
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Modal Action Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs cursor-pointer transition-colors"
          >
            Close
          </button>

          {!isFinalized ? (
            <button
              type="button"
              onClick={() => onFinalize(quotation.id)}
              disabled={isFinalizing}
              className="px-6 py-3 rounded-xl btn-orange-glow text-white font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-orange-500/30 transition-all"
            >
              {isFinalizing ? (
                <>
                  <RotateCcw className="w-4 h-4 animate-spin" />
                  <span>Finalizing Booking...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  <span>Finalize &amp; Book Shipment Just Now</span>
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-xs bg-emerald-50 px-4 py-2.5 rounded-xl border border-emerald-200">
              <CheckCircle2 className="w-4 h-4" />
              <span>Finalized on {quotation.finalizedAt || "Today"}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
