import Link from "react";
import { ArrowRight, Star } from "lucide-react";
import { HeroGlobeVisual } from "@/components/hero/HeroGlobeVisual";
import { HeaderTrackerTrigger } from "@/components/layout/HeaderTrackerTrigger";

export function Hero() {
  return (
    <section
      className="relative text-white pt-10 pb-24 lg:pt-14 lg:pb-32 overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 78% 48%, rgba(53, 128, 249, 0.45), transparent 42%),
          linear-gradient(90deg, #092663 0%, #0E3278 28%, #1444A8 50%, #174ED0 72%, #1B59D1 100%)
        `,
      }}
    >
      {/* 1. BACKGROUND DOTTED MATRIX GRID (Top-Left) */}
      <div className="absolute top-12 left-10 w-52 h-36 bg-[radial-gradient(#ffffff20_1.5px,transparent_1.5px)] [background-size:14px_14px] pointer-events-none" />

      {/* 2. BOTTOM-LEFT ORANGE SEMI-CIRCLE */}
      <div className="absolute -bottom-10 -left-10 sm:-bottom-12 sm:-left-12 w-48 sm:w-60 lg:w-64 h-48 sm:h-60 lg:h-64 rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />

      {/* 3. BOTTOM WHITE CURVE DIVIDER TRANSITION (SYMMETRICAL ON BOTH SIDES) */}
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-16 sm:h-24 pointer-events-none z-10"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M 0 100 L 0 35 C 360 90, 1080 90, 1440 35 L 1440 100 Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Typography & Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0E3278]/90 border border-white/20 text-white text-[11px] font-extrabold tracking-wider uppercase backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF7824] animate-pulse" />
              GLOBAL FREIGHT, MADE SIMPLE
            </div>

            {/* Main H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
              Move anything,
              <br />
              anywhere,
              <br />
              <span className="text-[#FF7824] relative inline-block">
                the easy way.
                <span className="absolute bottom-1 left-0 right-0 h-1 bg-[#FF7824]/40 rounded-full" />
              </span>
            </h1>

            {/* Subtitle / Body Text */}
            <p className="text-blue-100/90 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
              EasyFly brings air, ocean and road freight into one simple
              platform: live tracking, upfront pricing and real people who pick
              up the phone.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#quote-section"
                className="relative inline-flex items-center gap-2.5 px-8 py-3.5 btn-orange-glow font-extrabold text-sm sm:text-base group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <HeaderTrackerTrigger
                label="Track Shipment"
                variant="button"
              />
            </div>

            {/* Shippers Rating directly under Hero CTA Buttons (Matching Reference Image) */}
            <div className="pt-3">
              <div className="flex items-center gap-3.5">
                {/* Avatar stack with exact ground shadows */}
                <div className="flex flex-col items-start shrink-0">
                  <div className="flex -space-x-2 relative z-10">
                    {/* Avatar 1 */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 border-2 border-white flex items-center justify-center overflow-hidden shadow-sm">
                      <svg viewBox="0 0 40 40" className="w-full h-full">
                        <circle cx="20" cy="20" r="20" fill="#fde047" />
                        <circle cx="20" cy="15" r="7" fill="#0E3278" />
                        <path d="M7 38 C7 28, 33 28, 33 38 Z" fill="#FF7824" />
                      </svg>
                    </div>
                    {/* Avatar 2 */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-400 border-2 border-white flex items-center justify-center overflow-hidden shadow-sm">
                      <svg viewBox="0 0 40 40" className="w-full h-full">
                        <circle cx="20" cy="20" r="20" fill="#1B59D1" />
                        <circle cx="20" cy="15" r="7" fill="#ffffff" />
                        <path d="M7 38 C7 28, 33 28, 33 38 Z" fill="#0E3278" />
                      </svg>
                    </div>
                    {/* Avatar 3 */}
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-200 to-white border-2 border-white flex items-center justify-center overflow-hidden shadow-sm">
                      <svg viewBox="0 0 40 40" className="w-full h-full">
                        <circle cx="20" cy="20" r="20" fill="#E1EAFA" />
                        <circle cx="20" cy="15" r="7" fill="#0E3278" />
                        <path d="M7 38 C7 28, 33 28, 33 38 Z" fill="#ffffff" />
                      </svg>
                    </div>
                  </div>

                  {/* Avatar Ground Shadows directly underneath */}
                  <div className="flex -space-x-1.5 opacity-30 mt-0.5 ml-1">
                    <div className="w-6 h-2 rounded-full bg-black/50 blur-[1.5px]" />
                    <div className="w-6 h-2 rounded-full bg-black/50 blur-[1.5px]" />
                    <div className="w-6 h-2 rounded-full bg-black/50 blur-[1.5px]" />
                  </div>
                </div>

                {/* Stars & Rating Label */}
                <div className="space-y-0.5">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-blue-100 font-medium">
                    <span className="font-extrabold text-white">4.9 / 5</span> from 2,400+ happy shippers
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Globe & Floating Vector Graphic Visual */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <HeroGlobeVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
