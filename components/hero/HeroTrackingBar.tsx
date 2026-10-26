"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Plane,
  ArrowRight,
  Search,
  ChevronDown,
  Clock,
  ShieldCheck,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { ShipmentTrackerModal } from "@/components/tracking/ShipmentTrackerModal";
import { HeroTruckVisual } from "@/components/hero/HeroTruckVisual";
import { useAuth } from "@/lib/context/AuthContext";

interface QuoteResultData {
  origin: string;
  destination: string;
  service: string;
  weight: string;
  minRate: number;
  maxRate: number;
  eta: string;
  refNumber: string;
}

export function HeroTrackingBar() {
  const router = useRouter();
  const { user, openAuthModal } = useAuth();
  const [activeTab, setActiveTab] = useState<"quote" | "track">("quote");

  // Quote tab inputs
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [service, setService] = useState("Air Freight");
  const [weight, setWeight] = useState("250 kg");

  // Basic Quote Result state
  const [quoteResult, setQuoteResult] = useState<QuoteResultData | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Track tab inputs
  const [trackingCode, setTrackingCode] = useState("EF-20418");
  const [trackerModalOpen, setTrackerModalOpen] = useState(false);

  function generateBasicQuote(customOrigin?: string, customDest?: string) {
    setIsCalculating(true);

    const originVal = (customOrigin !== undefined ? customOrigin : origin).trim() || "Shanghai (PVG), CN";
    const destVal = (customDest !== undefined ? customDest : destination).trim() || "Frankfurt (FRA), DE";
    const weightVal = weight.trim() || "250 kg";
    const numericWeight = parseFloat(weightVal.replace(/[^0-9.]/g, "")) || 250;

    let minRate = 0;
    let maxRate = 0;
    let etaString = "3 - 5 Business Days";

    if (service === "Air Freight") {
      minRate = Math.round(numericWeight * 5.2 + 320);
      maxRate = Math.round(numericWeight * 6.8 + 460);
      etaString = "2 - 4 Business Days (Direct Flight)";
    } else if (service === "Ocean Freight") {
      minRate = Math.max(890, Math.round(numericWeight * 1.8 + 420));
      maxRate = Math.max(1250, Math.round(numericWeight * 2.3 + 580));
      etaString = "18 - 24 Days (Port-to-Port)";
    } else if (service === "Road & Rail") {
      minRate = Math.round(numericWeight * 2.4 + 260);
      maxRate = Math.round(numericWeight * 3.2 + 370);
      etaString = "4 - 7 Business Days (Intermodal)";
    } else if (service === "Warehousing") {
      minRate = 450;
      maxRate = 720;
      etaString = "Immediate Allocation (30 Days Included)";
    } else {
      minRate = 220;
      maxRate = 380;
      etaString = "Same-Day Filing & Pre-Clearance";
    }

    setTimeout(() => {
      setQuoteResult({
        origin: originVal,
        destination: destVal,
        service,
        weight: weightVal,
        minRate,
        maxRate,
        eta: etaString,
        refNumber: `EFQ-${Math.floor(100000 + Math.random() * 900000)}`,
      });
      setIsCalculating(false);
    }, 250);
  }

  function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      openAuthModal(
        "login",
        "Please sign in or create an account to get an instant freight quote.",
        () => {
          generateBasicQuote();
        }
      );
      return;
    }

    generateBasicQuote();
  }

  function handleTrackSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (trackingCode.trim()) {
      setTrackerModalOpen(true);
    }
  }

  const handleContactSalesClick = () => {
    if (!quoteResult) return;
    const url = `/contact?from=${encodeURIComponent(quoteResult.origin)}&to=${encodeURIComponent(
      quoteResult.destination
    )}&service=${encodeURIComponent(quoteResult.service)}&weight=${encodeURIComponent(
      quoteResult.weight
    )}#contact-form`;
    router.push(url);
  };

  return (
    <section className="relative z-20" id="quote-section">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-30 sm:-mt-40 lg:-mt-42 mb-0 relative z-30">
        {/* Top Overlapping Element: Delivery Truck cruising end-to-end along Card edge */}
        <div className="relative w-full h-11 sm:h-13 mb-[-1px] z-20 pointer-events-none">
          <div className="absolute bottom-[-10px] sm:bottom-[-12px] animate-truck-end-to-end">
            <HeroTruckVisual />
          </div>
        </div>

        {/* Main Floating White Quote Form Card */}
        <div className="bg-white rounded-[22px] shadow-[0_20px_50px_rgba(10,35,85,0.25)] border border-slate-100 p-6 sm:p-8">
          {/* Tab Selector */}
          <div className="flex items-center gap-8 border-b border-slate-200/80 pb-3.5 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab("quote")}
              className={`text-base font-extrabold pb-2.5 transition-all relative cursor-pointer ${
                activeTab === "quote"
                  ? "text-[#FF7824]"
                  : "text-[#7380A4] hover:text-[#0E2F6F]"
              }`}
            >
              <span>Get a Quote</span>
              {activeTab === "quote" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF7824] rounded-full" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("track")}
              className={`text-base font-extrabold pb-2.5 transition-all relative cursor-pointer ${
                activeTab === "track"
                  ? "text-[#FF7824]"
                  : "text-[#7380A4] hover:text-[#0E2F6F]"
              }`}
            >
              <span>Track Shipment</span>
              {activeTab === "track" && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF7824] rounded-full" />
              )}
            </button>
          </div>

          {/* Form Content: Get Quote Mode */}
          {activeTab === "quote" ? (
            quoteResult ? (
              /* Basic Quote Data Card */
              <div className="space-y-5 animate-in fade-in duration-300">
                {/* Top Summary Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="px-3.5 py-1.5 rounded-full bg-blue-50 text-[#0a2456] border border-blue-200/60 font-bold text-xs sm:text-sm flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#2468E7]" />
                      <span>
                        {quoteResult.origin} → {quoteResult.destination}
                      </span>
                    </div>
                    <span className="px-3 py-1.5 rounded-full bg-orange-50 text-[#ff7824] border border-orange-200/60 font-bold text-xs sm:text-sm">
                      {quoteResult.service}
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-xs sm:text-sm">
                      {quoteResult.weight}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Instant Upfront Estimate
                    </span>
                    <span className="font-mono text-slate-400 font-semibold hidden sm:inline">
                      {quoteResult.refNumber}
                    </span>
                  </div>
                </div>

                {/* 3 Metric Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
                  {/* Estimated Rate */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Estimated Freight Rate
                    </span>
                    <div className="text-xl sm:text-2xl font-black text-[#0a1633] mt-0.5 tracking-tight">
                      ${quoteResult.minRate.toLocaleString()} – ${quoteResult.maxRate.toLocaleString()}{" "}
                      <span className="text-xs font-bold text-slate-500">USD</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Upfront binding estimate • All terminal & fuel surcharges included.
                    </p>
                  </div>

                  {/* Estimated Transit Time */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Estimated Transit Time
                    </span>
                    <div className="text-lg sm:text-xl font-black text-[#0a1633] mt-0.5 tracking-tight">
                      {quoteResult.eta}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Door-to-door or terminal milestones with live satellite GPS tracking.
                    </p>
                  </div>

                  {/* Customs & Support */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Customs & Telematics
                    </span>
                    <div className="text-sm sm:text-base font-black text-emerald-700 mt-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Pre-Screened & Compliant</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Assigned human freight specialist dedicated to your shipment.
                    </p>
                  </div>
                </div>

                {/* Sales Team 30-min Contact Callout Banner (Requested by user) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50/80 to-blue-50/80 border border-orange-200/90 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#ff7824] text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-500/30">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[#0a1633] leading-tight">
                        To know more further, please contact us.
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 leading-relaxed font-medium">
                        Our sales team will reach out to you within 30 mins to finalize your cargo booking.
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 w-full md:w-auto">
                    <button
                      type="button"
                      onClick={handleContactSalesClick}
                      className="w-full md:w-auto px-6 py-3.5 btn-orange-glow font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                      <span>Contact Sales Team</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Bottom Options Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-500">
                  <button
                    type="button"
                    onClick={() => setQuoteResult(null)}
                    className="text-orange-600 hover:text-orange-700 font-bold hover:underline cursor-pointer flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Change shipment parameters / New quote</span>
                  </button>

                  <span className="text-[11px] text-slate-400">
                    Quote reference: {quoteResult.refNumber} • Valid for 14 calendar days
                  </span>
                </div>
              </div>
            ) : (
              /* Input Form */
              <form
                onSubmit={handleQuoteSubmit}
                className="flex flex-col lg:flex-row items-stretch lg:items-end gap-3.5"
              >
                {/* Shipping From */}
                <div className="flex-1 space-y-1.5 min-w-0">
                  <label className="text-xs font-extrabold text-[#0E2F6F] block">
                    Shipping from
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2468E7]" />
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="City or port (e.g. Shanghai PVG)"
                      className="w-full pl-10 pr-3 py-3.5 bg-white border border-[#D9E6FA] rounded-2xl text-xs sm:text-sm font-medium text-[#0E2F6F] placeholder:text-[#7380A4] focus:outline-none focus:ring-2 focus:ring-[#2468E7] transition-all"
                    />
                  </div>
                </div>

                {/* Shipping To */}
                <div className="flex-1 space-y-1.5 min-w-0">
                  <label className="text-xs font-extrabold text-[#0E2F6F] block">
                    Shipping to
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2468E7]" />
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="City or port (e.g. Frankfurt FRA)"
                      className="w-full pl-10 pr-3 py-3.5 bg-white border border-[#D9E6FA] rounded-2xl text-xs sm:text-sm font-medium text-[#0E2F6F] placeholder:text-[#7380A4] focus:outline-none focus:ring-2 focus:ring-[#2468E7] transition-all"
                    />
                  </div>
                </div>

                {/* Service Select */}
                <div className="flex-1 space-y-1.5 min-w-0">
                  <label className="text-xs font-extrabold text-[#0E2F6F] block">
                    Service
                  </label>
                  <div className="relative">
                    <Plane className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2468E7] pointer-events-none" />
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full pl-10 pr-8 py-3.5 bg-white border border-[#D9E6FA] rounded-2xl text-xs sm:text-sm font-medium text-[#0E2F6F] focus:outline-none focus:ring-2 focus:ring-[#2468E7] transition-all appearance-none cursor-pointer"
                    >
                      <option value="Air Freight">Air Freight</option>
                      <option value="Ocean Freight">Ocean Freight</option>
                      <option value="Road & Rail">Road & Rail</option>
                      <option value="Warehousing">Warehousing</option>
                      <option value="Customs Brokerage">Customs Brokerage</option>
                    </select>
                    <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#2468E7] pointer-events-none" />
                  </div>
                </div>

                {/* Weight */}
                <div className="w-full lg:w-28 space-y-1.5 shrink-0">
                  <label className="text-xs font-extrabold text-[#0E2F6F] block text-center">
                    Weight
                  </label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="250 kg"
                    className="w-full px-3 py-3.5 bg-white border border-[#D9E6FA] rounded-2xl text-xs sm:text-sm font-medium text-[#0E2F6F] placeholder:text-[#7380A4] focus:outline-none focus:ring-2 focus:ring-[#2468E7] transition-all text-center"
                  />
                </div>

                {/* Submit Button with Exact Luminous 360-Degree Radial Glow */}
                <div className="shrink-0">
                  <button
                    type="submit"
                    disabled={isCalculating}
                    className="w-full lg:w-auto py-3.5 px-8 btn-orange-glow font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap disabled:opacity-50"
                  >
                    {isCalculating ? (
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Get Quote</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )
          ) : (
            /* Form Content: Track Shipment Mode */
            <form
              onSubmit={handleTrackSubmit}
              className="flex flex-col sm:flex-row gap-4 items-end"
            >
              <div className="flex-1 space-y-1.5 w-full">
                <label className="text-xs font-extrabold text-[#0E2F6F] block">
                  Shipment Tracking Number
                </label>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7380A4]" />
                  <input
                    type="text"
                    required
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="Enter tracking number (e.g. EF-20418)"
                    className="w-full pl-10 pr-3 py-3.5 bg-white border border-[#D9E6FA] rounded-2xl text-xs sm:text-sm font-medium text-[#0E2F6F] placeholder:text-[#7380A4] focus:outline-none focus:ring-2 focus:ring-[#2468E7] transition-all uppercase tracking-wider"
                  />
                </div>
              </div>

              <div className="shrink-0 w-full sm:w-auto">
                <button
                  type="submit"
                  className="w-full sm:w-auto py-3.5 px-8 btn-orange-glow font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Track Consignment</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Shipment Tracker Modal */}
      <ShipmentTrackerModal
        isOpen={trackerModalOpen}
        onClose={() => setTrackerModalOpen(false)}
        initialCode={trackingCode}
      />
    </section>
  );
}
