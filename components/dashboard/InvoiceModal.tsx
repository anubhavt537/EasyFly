"use client";

import React from "react";
import { InvoiceItem } from "./types";
import {
  X,
  Printer,
  Download,
  CreditCard,
  Building,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Clock,
} from "lucide-react";

interface InvoiceModalProps {
  invoice: InvoiceItem | null;
  onClose: () => void;
  onPayNow?: (invoiceId: string) => void;
  isPaying?: boolean;
}

export function InvoiceModal({
  invoice,
  onClose,
  onPayNow,
  isPaying = false,
}: InvoiceModalProps) {
  if (!invoice) return null;

  const isPaid = invoice.status === "Paid";

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[92vh] overflow-y-auto space-y-6">
        {/* Header Action Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                isPaid
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {isPaid ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Invoice Paid</span>
                </>
              ) : (
                <>
                  <Clock className="w-3.5 h-3.5" />
                  <span>Payment Due</span>
                </>
              )}
            </span>
            <span className="text-xs text-slate-500 font-mono font-medium">
              Ref #{invoice.id}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Print or Save PDF"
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

        {/* Invoice Printable Sheet */}
        <div className="space-y-6 print:p-0">
          {/* Company Branding & Invoice Metadata */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#ff7824] flex items-center justify-center text-white font-black text-sm">
                  EF
                </div>
                <span className="text-xl font-black text-[#0a1633] tracking-tight">
                  EasyFly Logistics Inc.
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                Global Air, Ocean &amp; Multimodal Freight Forwarding
                <br />
                Cargo Terminal 4, Gate 12 • JFK International Airport
                <br />
                New York, NY 11430, United States
                <br />
                EIN / VAT Reg: US-94-8819204
              </p>
            </div>

            <div className="sm:text-right space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                COMMERCIAL FREIGHT INVOICE
              </span>
              <div className="text-2xl font-black text-[#0a1633] font-mono">
                {invoice.id}
              </div>
              <div className="text-xs text-slate-500">
                Issue Date: <strong className="text-slate-800">{invoice.issueDate}</strong>
              </div>
              <div className="text-xs text-slate-500">
                Payment Due: <strong className="text-slate-800">{invoice.dueDate}</strong>
              </div>
              {invoice.paidDate && (
                <div className="text-xs text-emerald-600 font-semibold">
                  Paid On: {invoice.paidDate}
                </div>
              )}
            </div>
          </div>

          {/* Billed To & Shipment Reference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Billed To:
              </span>
              <div className="font-bold text-slate-900 text-sm">Apex Global Supply Ltd.</div>
              <div className="text-slate-600 mt-0.5">Attn: Logistics &amp; Accounts Payable</div>
              <div className="text-slate-500 mt-0.5">marcus.vance@apexlogistics.com</div>
              <div className="text-slate-500">Client ID: US-APEX-4921</div>
            </div>

            <div>
              <span className="text-slate-400 font-bold uppercase tracking-wider block mb-1">
                Shipment Reference:
              </span>
              <div className="font-mono font-bold text-blue-700 text-sm">
                Waybill #{invoice.shipmentId}
              </div>
              <div className="text-slate-700 font-medium mt-0.5">
                {invoice.description}
              </div>
              <div className="text-slate-500 mt-0.5">
                Incoterms: CIP (Carriage &amp; Insurance Paid)
              </div>
            </div>
          </div>

          {/* Itemized Line Items Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Freight Component / Description</th>
                  <th className="py-3 px-4 text-right">Amount (USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {invoice.items.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{item.name}</div>
                      <div className="text-slate-500 text-[11px]">{item.description}</div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                      ${item.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50/80 border-t border-slate-200">
                <tr>
                  <td className="py-2.5 px-4 text-slate-600 font-semibold">Subtotal</td>
                  <td className="py-2.5 px-4 text-right font-mono font-semibold text-slate-800">
                    ${invoice.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </td>
                </tr>
                <tr>
                  <td className="py-2 px-4 text-slate-500 text-[11px]">
                    International Export Tax (Zero Rated / Exempt)
                  </td>
                  <td className="py-2 px-4 text-right font-mono text-slate-500 text-[11px]">
                    $0.00
                  </td>
                </tr>
                <tr className="border-t border-slate-200 bg-orange-50/40">
                  <td className="py-3.5 px-4 font-black text-slate-900 text-sm">
                    Total Amount Due:
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono font-black text-lg text-[#0a1633]">
                    ${invoice.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })} USD
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Settlement / Banking Remittance */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Remittance &amp; Wire Payment Instructions:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 text-[11px]">
              <div>
                <strong>Bank:</strong> Bank of America Commercial NY
                <br />
                <strong>SWIFT / BIC:</strong> BOFAUS3NXXX
              </div>
              <div>
                <strong>Account:</strong> 4820-9182-3341
                <br />
                <strong>Reference Code:</strong> {invoice.id} (Mandatory)
              </div>
            </div>
            {invoice.paymentMethod && (
              <div className="pt-2 border-t border-slate-200 text-emerald-700 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Settled via {invoice.paymentMethod}</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF / Print</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs cursor-pointer transition-colors"
            >
              Close
            </button>

            {!isPaid && onPayNow && (
              <button
                type="button"
                onClick={() => onPayNow(invoice.id)}
                disabled={isPaying}
                className="px-5 py-2.5 rounded-xl btn-orange-glow text-white font-extrabold text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {isPaying ? "Processing..." : `Pay Now ($${invoice.amount.toLocaleString()})`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
