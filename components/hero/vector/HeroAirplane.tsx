import React from "react";

interface HeroAirplaneProps {
  className?: string;
}

export function HeroAirplane({ className = "" }: HeroAirplaneProps) {
  return (
    <div className={`relative flex items-center select-none ${className}`}>
      {/* Flight Takeoff Origin Marker Dot (Glowing Orange Circle with White Center) */}
      <div className="relative shrink-0 mr-1 flex items-center justify-center">
        <div className="w-5 h-5 rounded-full bg-[#FF7824]/30 flex items-center justify-center animate-pulse">
          <div className="w-3.5 h-3.5 rounded-full bg-[#FF7824] flex items-center justify-center shadow-[0_0_10px_#FF7824]">
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
          </div>
        </div>
      </div>

      {/* Jet Contrail Lines Trailing Behind */}
      <div className="flex flex-col gap-2.5 opacity-90 mr-[-10px] sm:mr-[-14px] z-0">
        <div className="w-24 sm:w-36 h-[2px] bg-gradient-to-r from-transparent via-white/80 to-white rounded-full" />
        <div className="w-16 sm:w-28 h-[1.5px] bg-gradient-to-r from-transparent via-white/60 to-white/90 rounded-full ml-6 sm:ml-8" />
      </div>

      {/* Airplane SVG Container */}
      <div className="relative transform -rotate-12 drop-shadow-[0_16px_28px_rgba(10,35,85,0.4)] z-10">
        <svg
          viewBox="0 0 180 75"
          className="w-36 sm:w-44 lg:w-48 h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* White Upper Fuselage */}
          <path
            d="M 15 38 C 15 38, 32 22, 90 20 C 148 18, 170 27, 170 38 C 170 40, 148 41, 90 40 C 32 39, 15 38, 15 38 Z"
            fill="#FFFFFF"
          />

          {/* Orange Lower Fuselage Stripe (#FF7824) */}
          <path
            d="M 15 38 C 15 38, 32 40, 90 40 C 148 41, 170 38, 170 38 C 170 46, 148 51, 90 48 C 32 46, 15 38, 15 38 Z"
            fill="#FF7824"
          />

          {/* Dark Blue Engine / Underbelly Accent */}
          <path
            d="M 75 44 C 85 45, 110 46, 120 44 C 115 48, 85 48, 75 44 Z"
            fill="#0B1E46"
          />

          {/* Cockpit Window */}
          <path d="M 158 29 L 165 33 L 158 35 Z" fill="#0B1E46" />

          {/* Cabin Windows (6 Circular Dots) */}
          <circle cx="146" cy="31" r="1.6" fill="#0B1E46" />
          <circle cx="140" cy="31" r="1.6" fill="#0B1E46" />
          <circle cx="134" cy="31" r="1.6" fill="#0B1E46" />
          <circle cx="128" cy="31" r="1.6" fill="#0B1E46" />
          <circle cx="122" cy="31" r="1.6" fill="#0B1E46" />
          <circle cx="116" cy="31" r="1.6" fill="#0B1E46" />

          {/* Branding Text on Plane */}
          <text
            x="64"
            y="33"
            fill="#0B1E46"
            fontSize="8"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-0.2px"
          >
            EasyFly Cargo
          </text>

          {/* Main Wing */}
          <path d="M 82 37 L 120 62 L 108 64 L 74 41 Z" fill="#FF7824" />
          <path d="M 82 37 L 114 13 L 122 14 L 90 35 Z" fill="#E1EAFA" />
          <path d="M 88 41 L 102 50 L 96 51 L 84 43 Z" fill="#1C58CA" />

          {/* Tail Fin */}
          <path d="M 28 36 L 12 10 L 26 10 L 40 35 Z" fill="#FF7824" />

          {/* Tail Horizontal Stabilizer */}
          <path d="M 22 36 L 14 26 L 20 26 L 30 36 Z" fill="#FF7824" opacity="0.9" />
        </svg>
      </div>
    </div>
  );
}
