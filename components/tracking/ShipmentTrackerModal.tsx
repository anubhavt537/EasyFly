"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { getShipmentByCode } from "@/lib/data/shipments";
import { ShipmentData } from "@/lib/types";
import {
  Search,
  X,
  Package,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface ShipmentTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode?: string;
}

export function ShipmentTrackerModal({
  isOpen,
  onClose,
  initialCode = "EF-20418",
}: ShipmentTrackerModalProps) {
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Load initial shipment when modal opens
  useEffect(() => {
    if (isOpen && initialCode) {
      const result = getShipmentByCode(initialCode);
      if (result) {
        setShipment(result);
        setError(null);
      } else {
        setError(`No active shipment found for "${initialCode}".`);
        setShipment(null);
      }
    }
  }, [isOpen, initialCode]);

  function handleSearch(searchCode?: string, e?: React.FormEvent) {
    if (e) e.preventDefault();
    const query = searchCode || code;
    if (!query.trim()) return;

    if (searchCode) setCode(searchCode);
    setLoading(true);
    setError(null);

    setTimeout(() => {
      const result = getShipmentByCode(query);
      if (result) {
        setShipment(result);
        setError(null);
      } else {
        setError(`No active shipment found for "${query}". Try "EF-20418".`);
        setShipment(null);
      }
      setLoading(false);
    }, 250);
  }

  if (!isOpen || !mounted || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracker-title"
      className="fixed inset-0 z-[100001] flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0a1633] text-white px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center text-white shrink-0">
              <Package className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 id="tracker-title" className="text-sm font-bold text-white leading-tight">
                Live Cargo Telematics Tracking
              </h2>
              <p className="text-[11px] text-slate-300 leading-tight">
                Real-time satellite & gateway milestone updates
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-orange-400"
            aria-label="Close tracking window"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search input bar */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
          <form onSubmit={(e) => handleSearch(code, e)} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter tracking number (e.g. EF-20418)"
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all uppercase tracking-wider"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-1.5 btn-orange-glow text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Track"
              )}
            </button>
          </form>
          <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500">
            <span>Quick test IDs:</span>
            <button
              type="button"
              onClick={() => handleSearch("EF-20418")}
              className="font-mono text-orange-600 hover:underline font-semibold"
            >
              EF-20418
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleSearch("EF-88102")}
              className="font-mono text-orange-600 hover:underline font-semibold"
            >
              EF-88102
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleSearch("EF-51920")}
              className="font-mono text-orange-600 hover:underline font-semibold"
            >
              EF-51920
            </button>
          </div>
        </div>

        {/* Content area */}
        <div className="p-4 sm:p-5 max-h-[50vh] sm:max-h-[52vh] overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {shipment && (
            <div className="space-y-4">
              {/* Summary Card */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-[#0a1633] text-white space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                  <div>
                    <span className="text-[10px] font-semibold text-orange-400 uppercase tracking-widest block">
                      Waybill / Tracking No.
                    </span>
                    <span className="text-lg font-bold font-mono tracking-wider text-white">
                      {shipment.trackingNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {shipment.status}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      <Clock className="w-3 h-3" />
                      ETA: {shipment.eta}
                    </span>
                  </div>
                </div>

                {/* Route visualization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-400" />
                      Origin
                    </span>
                    <p className="font-semibold text-xs sm:text-sm text-slate-100">
                      {shipment.origin}
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      Destination
                    </span>
                    <p className="font-semibold text-xs sm:text-sm text-slate-100">
                      {shipment.destination}
                    </p>
                  </div>
                </div>

                {/* Meta stats */}
                <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-white/10 text-[11px]">
                  <div>
                    <span className="text-slate-400 block">Service:</span>
                    <span className="font-medium text-slate-200">
                      {shipment.serviceType}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Weight:</span>
                    <span className="font-medium text-slate-200">
                      {shipment.weight}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Customs:</span>
                    <span className="font-medium text-emerald-300 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      Cleared
                    </span>
                  </div>
                </div>
              </div>

              {/* Milestones Timeline */}
              <div>
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Transit Milestones & Checkpoints
                </h3>
                <div className="space-y-2.5">
                  {shipment.checkpoints.map((cp, idx) => (
                    <div key={idx} className="flex gap-2.5 relative">
                      {idx !== shipment.checkpoints.length - 1 && (
                        <div
                          className={`absolute left-2.5 top-5 bottom-0 w-0.5 ${cp.completed ? "bg-emerald-400" : "bg-slate-200"
                            }`}
                        />
                      )}
                      <div className="relative z-10 shrink-0">
                        {cp.completed ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-slate-200 border-2 border-white text-slate-400 flex items-center justify-center" />
                        )}
                      </div>
                      <div className="flex-1 pb-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <p
                            className={`text-xs sm:text-sm font-semibold ${cp.current
                                ? "text-orange-600 font-bold"
                                : cp.completed
                                  ? "text-slate-900"
                                  : "text-slate-500"
                              }`}
                          >
                            {cp.title}
                            {cp.current && (
                              <span className="ml-1.5 px-1.5 py-0.5 text-[9px] uppercase font-bold rounded bg-orange-100 text-orange-700">
                                Current
                              </span>
                            )}
                          </p>
                          <span className="text-[11px] text-slate-400">
                            {cp.timestamp}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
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

        {/* Footer */}
        <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="text-[11px]">Need customs broker documentation?</span>
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 font-semibold rounded-lg text-slate-700 transition-colors text-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
