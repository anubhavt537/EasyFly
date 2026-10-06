"use client";

import { useState } from "react";
import { lookupShipmentAction } from "@/app/actions/tracking";
import { ShipmentData } from "@/lib/types";
import {
  Search,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export function TrackPageClient() {
  const [code, setCode] = useState("EF-20418");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shipment, setShipment] = useState<ShipmentData | null>(null);

  async function handleSearch(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await lookupShipmentAction(code);
      if (res.success && res.data) {
        setShipment(res.data);
      } else {
        setError(res.message || "Shipment not found.");
        setShipment(null);
      }
    } catch {
      setError("An unexpected error occurred while looking up tracking code.");
    } finally {
      setLoading(false);
    }
  }

  // Auto-search default shipment on first load
  if (!shipment && !loading && !error && code === "EF-20418") {
    handleSearch();
  }

  return (
    <div className="space-y-8">
      {/* Search Input Box */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter waybill / tracking code (e.g. EF-20418)"
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm sm:text-base font-mono font-bold text-slate-900 uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3.5 btn-orange-glow font-bold text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Track Cargo</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <span>Try sample tracking IDs:</span>
          <button
            type="button"
            onClick={() => {
              setCode("EF-20418");
              handleSearch();
            }}
            className="font-mono text-orange-600 hover:underline font-semibold"
          >
            EF-20418 (Rotterdam to Chicago)
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => {
              setCode("EF-88102");
              handleSearch();
            }}
            className="font-mono text-orange-600 hover:underline font-semibold"
          >
            EF-88102 (Shanghai to London)
          </button>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}

      {/* Shipment Result Details */}
      {shipment && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 space-y-8 animate-in fade-in">
          {/* Header Summary */}
          <div className="p-6 rounded-2xl bg-[#0a1633] text-white space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block">
                  Carrier Waybill & Telematics ID
                </span>
                <h2 className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-wider">
                  {shipment.trackingNumber}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {shipment.status}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  <Clock className="w-3.5 h-3.5" />
                  ETA: {shipment.eta}
                </span>
              </div>
            </div>

            {/* Route */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-orange-400" />
                  Origin Port & Gateway
                </span>
                <p className="font-bold text-base sm:text-lg text-white">
                  {shipment.origin}
                </p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  Destination Hub & Gateway
                </span>
                <p className="font-bold text-base sm:text-lg text-white">
                  {shipment.destination}
                </p>
              </div>
            </div>

            {/* Meta statistics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
              <div>
                <span className="text-slate-400 block">Service:</span>
                <span className="font-bold text-slate-200">
                  {shipment.serviceType}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Carrier Flight/Vessel:</span>
                <span className="font-bold text-slate-200">
                  {shipment.carrier}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Cargo Weight:</span>
                <span className="font-bold text-slate-200">
                  {shipment.weight}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Customs Status:</span>
                <span className="font-bold text-emerald-300 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  Customs Cleared
                </span>
              </div>
            </div>
          </div>

          {/* Timeline of Checkpoints */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">
              Milestone Telematics Log
            </h3>
            <div className="space-y-6">
              {shipment.checkpoints.map((cp, idx) => (
                <div key={idx} className="flex gap-4 relative">
                  {idx !== shipment.checkpoints.length - 1 && (
                    <div
                      className={`absolute left-4 top-8 bottom-0 w-0.5 ${
                        cp.completed ? "bg-emerald-400" : "bg-slate-200"
                      }`}
                    />
                  )}
                  <div className="relative z-10 shrink-0">
                    {cp.completed ? (
                      <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-300 text-slate-400 flex items-center justify-center" />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`text-base font-bold ${
                          cp.current
                            ? "text-orange-600"
                            : cp.completed
                            ? "text-slate-900"
                            : "text-slate-400"
                        }`}
                      >
                        {cp.title}
                        {cp.current && (
                          <span className="ml-2 px-2.5 py-0.5 text-[11px] uppercase font-bold rounded-full bg-orange-100 text-orange-700">
                            Active Milestone
                          </span>
                        )}
                      </p>
                      <span className="text-xs font-medium text-slate-400">
                        {cp.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                      {cp.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
