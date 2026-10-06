"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Plane, ArrowRight, Search, ChevronDown } from "lucide-react";
import { ShipmentTrackerModal } from "@/components/tracking/ShipmentTrackerModal";
import { HeroTruckVisual } from "@/components/hero/HeroTruckVisual";

export function HeroTrackingBar() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"quote" | "track">("quote");

  // Quote tab inputs
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [service, setService] = useState("Air Freight");
  const [weight, setWeight] = useState("250 kg");

  // Track tab inputs
  const [trackingCode, setTrackingCode] = useState("EF-20418");
  const [trackerModalOpen, setTrackerModalOpen] = useState(false);

  function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    const quoteSection = document.getElementById("quote-section");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#quote-section");
    }
  }

  function handleTrackSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (trackingCode.trim()) {
      setTrackerModalOpen(true);
    }
  }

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
              className={`text-base font-extrabold pb-2.5 transition-all relative cursor-pointer ${activeTab === "quote"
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
              className={`text-base font-extrabold pb-2.5 transition-all relative cursor-pointer ${activeTab === "track"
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
                    placeholder="City or port"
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
                    placeholder="City or port"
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
                  className="w-full lg:w-auto py-3.5 px-8 btn-orange-glow font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Get Quote</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </form>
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
                    placeholder="e.g. EF-20418"
                    className="w-full pl-10 pr-4 py-3.5 bg-white border border-[#D9E6FA] rounded-2xl text-sm font-mono font-bold text-[#0E2F6F] uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-[#2468E7] transition-all"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto py-3.5 px-8 btn-orange-glow font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <span>Track Shipment</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </form>
          )}
        </div>
      </div>

      <ShipmentTrackerModal
        isOpen={trackerModalOpen}
        onClose={() => setTrackerModalOpen(false)}
        initialCode={trackingCode}
      />
    </section>
  );
}
