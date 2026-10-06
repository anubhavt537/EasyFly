import React from "react";
import { WORKFLOW_STEPS } from "@/lib/data/workflow";
import { FileText, Globe, Truck, Check } from "lucide-react";

export function HowItWorks() {
  const stepIcons = [
    <FileText key="1" className="w-7 h-7 text-[#2563eb]" strokeWidth={2.2} />,
    <Globe key="2" className="w-7 h-7 text-[#2563eb]" strokeWidth={2.2} />,
    <Truck key="3" className="w-7 h-7 text-[#2563eb]" strokeWidth={2.2} />,
    <Check key="4" className="w-7 h-7 text-[#2563eb]" strokeWidth={3} />,
  ];

  return (
    <div className="relative">
      {/* Top Wave SVG Transition from preceding white section into #ebf2ff */}
      <div className="w-full overflow-hidden leading-none bg-white -mb-1 pointer-events-none">
        <svg
          viewBox="0 0 1440 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 md:h-32 lg:h-40 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0,70 C260,165 480,15 760,105 C1040,185 1260,25 1440,75 L1440,180 L0,180 Z"
            fill="#ebf2ff"
          />
        </svg>
      </div>

      {/* Main How It Works Section */}
      <section id="how-it-works" className="bg-[#ebf2ff] pt-2 sm:pt-4 pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#ffe8d6] text-[#ff7824] text-xs font-bold uppercase tracking-wider mb-3.5 shadow-sm">
              HOW IT WORKS
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight">
              Four steps to delivered.
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              No jargon and no surprises, just a clear path from pickup to doorstep.
            </p>
          </div>

          {/* 4 Connected Steps Grid with Flight Path */}
          <div className="relative pt-6">
            {/* Desktop Connecting Flight Line */}
            <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] -translate-y-1/2 h-0 border-t-2 border-dashed border-[#ff7824] z-0" />

            {/* Flight Plane Badges placed at 25%, 50%, 75% along the dashed line */}
            <div className="hidden lg:flex absolute top-6 left-[25%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-sm border border-orange-100 items-center justify-center z-10">
              <svg
                className="w-4 h-4 text-[#ff7824] fill-current"
                viewBox="0 0 24 24"
              >
                <path
                  d="M22 16.5v-2.5l-8.5-5.5V3.2c0-.66-.54-1.2-1.2-1.2-.66 0-1.2.54-1.2 1.2v5.3L2.6 14v2.5l8.5-2.7V19l-2.2 1.7v1.8l3.4-1 3.4 1v-1.8L13.5 19v-5.2L22 16.5z"
                  transform="rotate(90 12 12)"
                />
              </svg>
            </div>

            <div className="hidden lg:flex absolute top-6 left-[50%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-sm border border-orange-100 items-center justify-center z-10">
              <svg
                className="w-4 h-4 text-[#ff7824] fill-current"
                viewBox="0 0 24 24"
              >
                <path
                  d="M22 16.5v-2.5l-8.5-5.5V3.2c0-.66-.54-1.2-1.2-1.2-.66 0-1.2.54-1.2 1.2v5.3L2.6 14v2.5l8.5-2.7V19l-2.2 1.7v1.8l3.4-1 3.4 1v-1.8L13.5 19v-5.2L22 16.5z"
                  transform="rotate(90 12 12)"
                />
              </svg>
            </div>

            <div className="hidden lg:flex absolute top-6 left-[75%] -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-sm border border-orange-100 items-center justify-center z-10">
              <svg
                className="w-4 h-4 text-[#ff7824] fill-current"
                viewBox="0 0 24 24"
              >
                <path
                  d="M22 16.5v-2.5l-8.5-5.5V3.2c0-.66-.54-1.2-1.2-1.2-.66 0-1.2.54-1.2 1.2v5.3L2.6 14v2.5l8.5-2.7V19l-2.2 1.7v1.8l3.4-1 3.4 1v-1.8L13.5 19v-5.2L22 16.5z"
                  transform="rotate(90 12 12)"
                />
              </svg>
            </div>

            {/* 4 Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
              {WORKFLOW_STEPS.map((step, idx) => (
                <div
                  key={step.step}
                  className="bg-white rounded-[26px] pt-12 pb-8 px-6 text-center shadow-lg shadow-blue-950/[0.04] border border-white hover:shadow-xl transition-all duration-300 relative flex flex-col items-center justify-start group"
                >
                  {/* Top Orange Circle Number Badge */}
                  <div className="w-14 h-14 rounded-full bg-[#ff7824] text-white font-extrabold text-xl flex items-center justify-center absolute -top-7 left-1/2 -translate-x-1/2 shadow-md shadow-orange-500/25 z-20 group-hover:scale-105 transition-transform">
                    {step.step}
                  </div>

                  {/* Central Light Blue Icon Container */}
                  <div className="w-16 h-16 rounded-full bg-[#ebf2ff] flex items-center justify-center mb-5 group-hover:bg-blue-100/70 transition-colors">
                    {stepIcons[idx]}
                  </div>

                  {/* Card Title */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5 tracking-tight">
                    {step.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-[13.5px] text-slate-500 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
