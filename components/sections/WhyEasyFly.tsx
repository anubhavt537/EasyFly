import React from "react";
import { WHY_EASYFLY_PILLARS } from "@/lib/data/network";
import { Zap, MapPin, ShieldCheck, Headphones, Heart } from "lucide-react";

/**
 * Cloud vector path matching the Hero section
 */
function HeroCloud({
  className = "w-28 h-auto",
  opacity = 0.45,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M 20 45 C 10 45, 5 32, 18 24 C 18 12, 35 6, 52 14 C 64 6, 82 10, 88 22 C 100 22, 108 30, 106 42 C 106 45, 100 45, 95 45 Z"
        fill="white"
        fillOpacity={opacity}
      />
    </svg>
  );
}

export function WhyEasyFly() {
  const pillarIcons: Record<string, React.ReactNode> = {
    zap: <Zap className="w-5 h-5 text-[#2563eb]" strokeWidth={2.2} />,
    "map-pin": <MapPin className="w-5 h-5 text-[#2563eb]" strokeWidth={2.2} />,
    "shield-check": <ShieldCheck className="w-5 h-5 text-[#2563eb]" strokeWidth={2.2} />,
    "user-check": <Headphones className="w-5 h-5 text-[#2563eb]" strokeWidth={2.2} />,
  };

  return (
    <section id="why-easyfly" className="py-20 sm:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Warehouse & Logistics Illustration Frame */}
          <div className="lg:col-span-6 relative flex justify-center py-6">
            {/* Main Visual Box with Linear Gradient: Top darker to Bottom #2266ea lighter */}
            <div
              className="relative w-full max-w-[480px] aspect-[1/1.05] rounded-[36px] sm:rounded-[42px] flex flex-col justify-between overflow-visible shadow-2xl shadow-blue-900/25"
              style={{
                background: "linear-gradient(180deg, #103482 0%, #1748b6 45%, #2266ea 100%)",
              }}
            >
              {/* Sky Background: Sun & Hero-style Clouds */}
              <div className="absolute inset-0 rounded-[36px] sm:rounded-[42px] overflow-hidden pointer-events-none">
                {/* Cloud 1 (Top Left) */}
                <div className="absolute top-6 left-6 sm:top-8 sm:left-8">
                  <HeroCloud className="w-28 sm:w-36 h-auto" opacity={0.45} />
                </div>

                {/* Cloud 2 (Top Mid-Right) */}
                <div className="absolute top-4 right-32 sm:right-36">
                  <HeroCloud className="w-20 sm:w-24 h-auto" opacity={0.35} />
                </div>

                {/* Orange Sun Disc */}
                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#ff7824] absolute top-16 sm:top-20 right-10 sm:right-12 opacity-95" />
              </div>

              {/* Floating Stat Badge 1: 98% Customer Retention (90/10 overlap on right edge) */}
              <div className="absolute top-4 sm:top-5 right-0 translate-x-[10%] bg-white text-slate-900 rounded-2xl px-4 py-3 shadow-2xl shadow-blue-950/25 border border-white flex items-center gap-3.5 z-30">
                <div className="w-10 h-10 rounded-full bg-[#ff7824] text-white flex items-center justify-center shrink-0 shadow-md shadow-orange-500/30">
                  <Heart className="w-5 h-5 fill-white text-white" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-black text-slate-900 leading-none">
                    98%
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mt-1">
                    customer retention
                  </div>
                </div>
              </div>

              {/* Floating Stat Badge 2: Live Tracking every 15 minutes (Left side) */}
              <div className="absolute top-[32%] -left-3 sm:-left-5 bg-white text-slate-900 rounded-2xl px-4 py-3 shadow-2xl shadow-blue-950/25 border border-white flex items-center gap-3.5 z-30">
                <div className="w-10 h-10 rounded-full bg-[#2563eb] text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/30">
                  <MapPin className="w-5 h-5 fill-white text-white" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-bold text-slate-900 leading-none">
                    Live tracking
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 mt-1">
                    every 15 minutes
                  </div>
                </div>
              </div>

              <div />

              {/* Warehouse Building & Road Container */}
              <div className="relative w-full z-10">
                {/* Warehouse Building ("EASYFLY HUB") */}
                <div className="px-5 sm:px-7">
                  {/* Roof Badge */}
                  <div className="flex justify-center -mb-0.5">
                    <div className="bg-[#ff7824] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase px-6 py-2 rounded-xl shadow-md">
                      EASYFLY HUB
                    </div>
                  </div>

                  {/* Dark Blue Roof Canopy with slight overhang */}
                  <div className="w-full bg-[#1e40af] h-4 rounded-t-md shadow-md" />

                  {/* White Warehouse Facade with 3 Bays */}
                  <div className="bg-white px-3 sm:px-4 pt-3 pb-0 rounded-b-none border-x border-slate-200 grid grid-cols-3 gap-2.5 sm:gap-3 relative shadow-sm">
                    {/* Bay 1 */}
                    <div className="flex flex-col items-center">
                      <div className="w-5 h-5 rounded bg-[#1e40af] text-white text-[10px] font-bold flex items-center justify-center mb-1.5 shadow-sm">
                        1
                      </div>
                      <div className="w-full h-28 bg-[#f8fafc] border border-slate-200 rounded-t flex flex-col justify-evenly py-1 relative">
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                      </div>
                    </div>

                    {/* Bay 2 */}
                    <div className="flex flex-col items-center">
                      <div className="w-5 h-5 rounded bg-[#ff7824] text-white text-[10px] font-bold flex items-center justify-center mb-1.5 shadow-sm">
                        2
                      </div>
                      <div className="w-full h-28 bg-[#f8fafc] border border-slate-200 rounded-t flex flex-col justify-evenly py-1 relative">
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                      </div>
                    </div>

                    {/* Bay 3 */}
                    <div className="flex flex-col items-center">
                      <div className="w-5 h-5 rounded bg-[#1e40af] text-white text-[10px] font-bold flex items-center justify-center mb-1.5 shadow-sm">
                        3
                      </div>
                      <div className="w-full h-28 bg-[#f8fafc] border border-slate-200 rounded-t flex flex-col justify-evenly py-1 relative">
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                        <div className="w-full h-0.5 bg-slate-200" />
                      </div>
                    </div>

                    {/* Stacked Cargo Boxes in front of Bay 1 */}
                    <div className="absolute left-2 sm:left-3 bottom-0 z-20 pointer-events-none">
                      <svg className="w-16 sm:w-20 h-14 sm:h-16" viewBox="0 0 70 60" fill="none">
                        {/* Bottom Row */}
                        <rect x="2" y="36" width="18" height="18" rx="2" fill="#ea580c" />
                        <line x1="11" y1="36" x2="11" y2="54" stroke="#f97316" strokeWidth="1.5" />
                        <rect x="23" y="36" width="18" height="18" rx="2" fill="#f97316" />
                        <line x1="32" y1="36" x2="32" y2="54" stroke="#ea580c" strokeWidth="1.5" />
                        <rect x="44" y="36" width="18" height="18" rx="2" fill="#ea580c" />
                        <line x1="53" y1="36" x2="53" y2="54" stroke="#f97316" strokeWidth="1.5" />
                        {/* Middle Row */}
                        <rect x="13" y="18" width="18" height="18" rx="2" fill="#f97316" />
                        <line x1="22" y1="18" x2="22" y2="36" stroke="#ea580c" strokeWidth="1.5" />
                        <rect x="34" y="18" width="18" height="18" rx="2" fill="#ea580c" />
                        <line x1="43" y1="18" x2="43" y2="36" stroke="#f97316" strokeWidth="1.5" />
                        {/* Top Box */}
                        <rect x="23" y="2" width="18" height="16" rx="2" fill="#f97316" />
                        <line x1="32" y1="2" x2="32" y2="18" stroke="#ea580c" strokeWidth="1.5" />
                      </svg>
                    </div>

                    {/* Pallet Package in front of Bay 2 */}
                    <div className="absolute left-[36%] bottom-0 z-20 pointer-events-none">
                      <div className="w-16 sm:w-20 h-12 sm:h-14 bg-white rounded-t-md border-2 border-slate-200 shadow-sm flex flex-col justify-center items-center">
                        <div className="w-full h-3 bg-[#ff7824]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dark Asphalt Road at Bottom with Dashed Centerline & Delivery Truck */}
                <div className="w-full h-12 sm:h-14 bg-[#1e293b] rounded-b-[36px] sm:rounded-b-[42px] relative flex items-center px-6">
                  {/* Dashed Centerline */}
                  <div className="w-full border-t-2 border-dashed border-white/70" />

                  {/* Delivery Truck */}
                  <div className="absolute right-2 sm:right-4 -top-8 sm:-top-9 z-30 w-40 sm:w-48 select-none pointer-events-none">
                    <svg
                      viewBox="0 0 180 70"
                      className="w-full h-auto drop-shadow-lg"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Trailer Body */}
                      <rect x="5" y="10" width="118" height="42" fill="#FFFFFF" rx="4" />
                      <rect x="7" y="12" width="114" height="38" fill="#F8FAFC" />

                      {/* Lower Blue Banner */}
                      <rect x="5" y="34" width="118" height="18" fill="#1C58CA" rx="0" />

                      {/* Diagonal Orange Accent Stripe */}
                      <path d="M5 38 L35 10 L45 10 L15 38 Z" fill="#FD7D20" />

                      {/* Branding Text */}
                      <text
                        x="18"
                        y="27"
                        fill="#0E2F6F"
                        fontSize="11"
                        fontWeight="900"
                        fontFamily="sans-serif"
                        letterSpacing="-0.3"
                      >
                        EasyFly
                      </text>
                      <text
                        x="65"
                        y="27"
                        fill="#FD7D20"
                        fontSize="7"
                        fontWeight="800"
                        fontFamily="sans-serif"
                        letterSpacing="0.5"
                      >
                        LOGISTICS
                      </text>

                      {/* Orange Cab */}
                      <path
                        d="M123 18 L152 18 C159 18 166 23 170 31 L174 40 L174 52 L123 52 Z"
                        fill="#FD7D20"
                      />

                      {/* Dark Blue Windshield */}
                      <path
                        d="M133 22 L152 22 C156 22 160 25 162 29 L164 34 L133 34 Z"
                        fill="#103784"
                      />

                      {/* Headlight & Bumper */}
                      <rect x="170" y="42" width="4" height="6" fill="#FEF08A" rx="1" />
                      <rect x="166" y="48" width="9" height="4" fill="#334155" rx="1" />

                      {/* Wheels with inner ring */}
                      <circle cx="30" cy="52" r="9" fill="#0E2F6F" />
                      <circle cx="30" cy="52" r="4" fill="#1C58CA" />

                      <circle cx="52" cy="52" r="9" fill="#0E2F6F" />
                      <circle cx="52" cy="52" r="4" fill="#1C58CA" />

                      <circle cx="148" cy="52" r="9" fill="#0E2F6F" />
                      <circle cx="148" cy="52" r="4" fill="#1C58CA" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Why EasyFly Content & 4 Clean Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#ffe8d6] text-[#ff7824] text-xs font-bold uppercase tracking-wider shadow-sm">
              WHY EASYFLY
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              <span className="text-[#0a1931] block">Freight, minus</span>
              <span className="text-[#ff7824] block">the friction.</span>
            </h2>

            {/* 4 Pillars List */}
            <div className="space-y-6 sm:space-y-7 pt-2">
              {WHY_EASYFLY_PILLARS.map((pillar) => (
                <div key={pillar.title} className="flex items-start gap-4 sm:gap-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#ebf2ff] flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    {pillarIcons[pillar.icon]}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0a1931]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
