import React from "react";
import { GlobalMapInteractive } from "@/components/sections/GlobalMapInteractive";
import { Globe, Package, Clock, Headphones } from "lucide-react";

const STATS = [
  { icon: Globe, value: "120+", label: "Countries served" },
  { icon: Package, value: "850k", label: "Shipments a year" },
  { icon: Clock, value: "99.2%", label: "On-time delivery" },
  { icon: Headphones, value: "24/7", label: "Live human support" },
];

export function GlobalNetwork() {
  return (
    <div className="relative">
      {/* Top transition: Straight line from #ebf2ff into white, with #0a2456 wave into Global Network */}
      <div className="w-full overflow-hidden leading-none bg-white -mb-1 pointer-events-none">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 md:h-32 lg:h-40 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,70 C280,165 520,15 800,105 C1060,185 1280,25 1440,75 L1440,180 L0,180 Z"
            fill="#0a2456"
          />
        </svg>
      </div>

      <section
        id="network"
        className="bg-[#0a2456] text-white pt-6 pb-16 sm:pb-20 relative overflow-hidden"
      >
        {/* Top-left subtle dot grid */}
        <div className="absolute top-8 left-8 sm:left-14 grid grid-cols-6 gap-2.5 opacity-25 pointer-events-none">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#265cb2]" />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#12316c] border border-[#265cb2]/40 text-[#ff7824] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              GLOBAL NETWORK
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-tight">
              Global reach. Local hands.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              One network spanning 120+ countries, with our own people on the ground at every major gateway.
            </p>
          </div>

          {/* Dotted world map with 6 flight routes */}
          <GlobalMapInteractive />

          {/* Stats card */}
          <div className="relative z-10 -mt-2 sm:-mt-4 bg-white rounded-[24px] p-5 sm:p-7 shadow-2xl shadow-blue-950/40 text-slate-900">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-5 lg:gap-y-0">
              {STATS.map(({ icon: Icon, value, label }, i) => (
                <div
                  key={label}
                  className={`flex items-center gap-4 lg:px-6 ${i > 0 ? "lg:border-l lg:border-slate-200" : ""
                    } ${i === 0 ? "lg:pl-2" : ""}`}
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#ebf2ff] flex items-center justify-center text-[#2563eb] flex-shrink-0">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#0a2456] tracking-tight leading-none">
                      {value}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                      {label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}