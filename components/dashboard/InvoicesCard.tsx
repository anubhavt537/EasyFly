"use client";

import React, { useState, useMemo } from "react";
import { InvoiceItem } from "./types";
import {
  Receipt,
  Download,
  CreditCard,
  CheckCircle2,
  Clock,
  Search,
  Filter,
  X,
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  TrendingDown,
  DollarSign,
  ArrowRight,
} from "lucide-react";

interface InvoicesCardProps {
  invoices: InvoiceItem[];
  onViewInvoice: (invoice: InvoiceItem) => void;
  onPayNow: (invoiceId: string) => void;
  payingInvoiceId: string | null;
  onOpenFullTable?: () => void;
}

export function InvoicesCard({
  invoices,
  onViewInvoice,
  onPayNow,
  payingInvoiceId,
  onOpenFullTable,
}: InvoicesCardProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | "due" | "paid">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Financial metrics
  const totalInvoiced = useMemo(
    () => invoices.reduce((sum, inv) => sum + inv.amount, 0),
    [invoices]
  );
  const totalPaid = useMemo(
    () =>
      invoices
        .filter((inv) => inv.status === "Paid")
        .reduce((sum, inv) => sum + inv.amount, 0),
    [invoices]
  );
  const totalDue = useMemo(
    () =>
      invoices
        .filter((inv) => inv.status === "Payment Due" || inv.status === "Overdue")
        .reduce((sum, inv) => sum + inv.amount, 0),
    [invoices]
  );

  const dueCount = invoices.filter((i) => i.status === "Payment Due").length;
  const paidCount = invoices.filter((i) => i.status === "Paid").length;

  // Filtered invoices
  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      if (statusFilter === "due" && inv.status !== "Payment Due" && inv.status !== "Overdue") {
        return false;
      }
      if (statusFilter === "paid" && inv.status !== "Paid") {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          inv.id.toLowerCase().includes(q) ||
          inv.shipmentId.toLowerCase().includes(q) ||
          inv.description.toLowerCase().includes(q) ||
          inv.issueDate.toLowerCase().includes(q) ||
          inv.dueDate.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [invoices, statusFilter, searchQuery]);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
      {/* Header and Financial Summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Receipt className="w-3.5 h-3.5" />
              <span>Billing &amp; Commercial Statements</span>
            </span>
            <span className="text-xs text-slate-500 font-medium">
              {invoices.length} Registered Invoices
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#0a1633] tracking-tight mt-1.5">
            Commercial Freight Invoices
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Access itemized VAT invoices, download printable carrier bills, and settle freight balances.
          </p>
        </div>

        {/* Financial KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 self-stretch lg:self-auto">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
              TOTAL INVOICED
            </span>
            <div className="text-lg font-black text-slate-900 font-mono mt-0.5">
              ${totalInvoiced.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </div>
            <span className="text-[11px] text-slate-500">
              {invoices.length} Commercial Waybills
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
            <span className="text-[10px] uppercase font-bold text-emerald-700 block tracking-wider">
              PAID TO DATE
            </span>
            <div className="text-lg font-black text-emerald-800 font-mono mt-0.5">
              ${totalPaid.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </div>
            <span className="text-[11px] text-emerald-600 font-medium">
              {paidCount} Settled Invoices
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200">
            <span className="text-[10px] uppercase font-bold text-amber-800 block tracking-wider flex items-center gap-1">
              {totalDue > 0 && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />}
              OUTSTANDING DUE
            </span>
            <div className="text-lg font-black text-amber-900 font-mono mt-0.5">
              ${totalDue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </div>
            <span className="text-[11px] text-amber-700 font-medium">
              {dueCount > 0 ? `${dueCount} Pending Payment` : "All Accounts Cleared"}
            </span>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl self-start">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              statusFilter === "all"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Invoices ({invoices.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("due")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
              statusFilter === "due"
                ? "bg-white text-amber-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>Payment Due</span>
            {dueCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-200 text-amber-900 text-[10px] font-black">
                {dueCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter("paid")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              statusFilter === "paid"
                ? "bg-white text-emerald-800 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Paid ({paidCount})
          </button>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px] sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search invoice #, waybill, route..."
            className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Invoices Data Grid */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider">
              <th className="py-3 px-4">Invoice #</th>
              <th className="py-3 px-4">Waybill &amp; Route</th>
              <th className="py-3 px-4">Issue / Due Date</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filteredInvoices.length > 0 ? (
              filteredInvoices.map((inv) => {
                const isPaid = inv.status === "Paid";
                const isPaying = payingInvoiceId === inv.id;

                return (
                  <tr
                    key={inv.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    {/* Invoice ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-[#0a1633] whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Receipt className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{inv.id}</span>
                      </div>
                    </td>

                    {/* Waybill & Route */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-slate-900">
                        {inv.description}
                      </div>
                      <div className="text-[11px] text-blue-600 font-mono mt-0.5">
                        Waybill Ref: {inv.shipmentId}
                      </div>
                    </td>

                    {/* Dates */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-slate-800 font-medium">
                        Issued: {inv.issueDate}
                      </div>
                      <div
                        className={`text-xs mt-0.5 ${
                          isPaid ? "text-emerald-600 font-semibold" : "text-amber-700 font-semibold"
                        }`}
                      >
                        {isPaid ? `Settled: ${inv.paidDate || "Paid"}` : `Due: ${inv.dueDate}`}
                      </div>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-4 font-mono font-black text-[#0a1633] whitespace-nowrap">
                      ${inv.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })} {inv.currency}
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                          isPaid
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {isPaid ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Paid</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3 text-amber-600" />
                            <span>Payment Due</span>
                          </>
                        )}
                      </span>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-2">
                        {/* If Payment Due: Show Pay Now Button */}
                        {!isPaid && (
                          <button
                            type="button"
                            onClick={() => onPayNow(inv.id)}
                            disabled={isPaying}
                            className="px-3 py-1.5 rounded-lg btn-orange-glow text-white font-extrabold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                          >
                            <CreditCard className="w-3 h-3" />
                            <span>{isPaying ? "Paying..." : "Pay Now"}</span>
                          </button>
                        )}

                        {/* View & Download PDF Button */}
                        <button
                          type="button"
                          onClick={() => onViewInvoice(inv)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer flex items-center gap-1"
                          title="View and download invoice"
                        >
                          <Download className="w-3 h-3 text-slate-600" />
                          <span>{isPaid ? "Download PDF" : "View"}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="py-10 text-center text-slate-500">
                  <Receipt className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="font-bold text-slate-700">No invoices match your filter criteria.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatusFilter("all");
                      setSearchQuery("");
                    }}
                    className="mt-2 text-xs font-bold text-[#ff7824] hover:underline cursor-pointer"
                  >
                    Reset invoice filters
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-slate-100 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>All freight invoices comply with US &amp; International VAT / customs invoicing standards.</span>
        </div>

        {onOpenFullTable && (
          <button
            type="button"
            onClick={onOpenFullTable}
            className="text-xs font-bold text-[#ff7824] hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
          >
            <span>Open Dedicated Invoices Database</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}
