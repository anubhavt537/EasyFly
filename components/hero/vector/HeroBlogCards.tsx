import React from "react";
import { Snowflake } from "lucide-react";

export function HeroBlogCards() {
  return (
    <div className="relative w-full max-w-[460px] h-[290px] sm:h-[320px] select-none flex items-center justify-center scale-90 sm:scale-95 origin-center">
      {/* 1. Exactly 2 Concentric Background Rings (Shifted Further Right) */}
      <div className="absolute -top-32 left-16 sm:left-24 w-[700px] h-[600px] pointer-events-none opacity-25 overflow-visible">
        <svg
          className="w-full h-full overflow-visible"
          viewBox="0 0 700 600"
          fill="none"
        >
          {/* Inner Circle Line */}
          <circle cx="230" cy="320" r="330" stroke="white" strokeWidth="1.3" />
          {/* Outer Circle Line */}
          <circle cx="230" cy="320" r="480" stroke="white" strokeWidth="1.3" />
        </svg>
      </div>

      {/* 2. Top-Right Dot Matrix Grid (Proper 8x6 Clean Grid) */}
      <div className="absolute -top-6 sm:-top-8 right-2 sm:right-6 grid grid-cols-8 gap-3 sm:gap-3.5 opacity-35 pointer-events-none z-0">
        {Array.from({ length: 48 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-white shadow-xs" />
        ))}
      </div>

      {/* 3. Floating "NEW" Orange Pill Badge */}
      <div className="absolute top-2 sm:top-3 right-8 sm:right-12 z-30 px-4 py-1 bg-[#ff7824] text-white text-xs font-black tracking-wider uppercase rounded-full shadow-[0_8px_25px_rgba(255,120,36,0.6),0_2px_8px_rgba(0,0,0,0.25)]">
        NEW
      </div>

      {/* ========================================================================= */}
      {/* CARD 1: TOP-LEFT CARD (City Skyline + Route Arc + EasyFly Truck)          */}
      {/* ========================================================================= */}
      <div className="absolute top-2 left-2 sm:left-4 w-[240px] sm:w-[270px] bg-white rounded-[24px] sm:rounded-[28px] p-2.5 sm:p-3 shadow-[0_12px_32px_rgba(4,18,50,0.32),0_4px_12px_rgba(0,0,0,0.15)] border border-white/60 transform -rotate-[9deg] hover:-rotate-[7deg] transition-all duration-300 z-10">
        {/* Inner Graphic */}
        <div className="relative h-32 sm:h-36 bg-gradient-to-b from-[#93c5fd] via-[#bfdbfe] to-[#dbeafe] rounded-[16px] sm:rounded-[18px] overflow-hidden p-2 flex flex-col justify-between">
          {/* Fluffy clouds */}
          <div className="absolute top-1 left-8 w-12 h-6 bg-white/80 rounded-full blur-[0.5px]" />
          <div className="absolute top-3 right-12 w-14 h-7 bg-white/70 rounded-full blur-[0.5px]" />

          {/* Orange Route Arc with 2 Location Pins */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 240 130" fill="none">
            {/* Dashed orange arc */}
            <path
              d="M 35 30 Q 110 -5 185 45"
              stroke="#ff7824"
              strokeWidth="2.5"
              strokeDasharray="4 3"
            />
            {/* Left Pin */}
            <g transform="translate(35, 30)">
              <circle cx="0" cy="0" r="6" fill="#ff7824" />
              <circle cx="0" cy="0" r="2.5" fill="#ffffff" />
            </g>
            {/* Right Pin */}
            <g transform="translate(185, 45)">
              <circle cx="0" cy="0" r="6" fill="#ff7824" />
              <circle cx="0" cy="0" r="2.5" fill="#ffffff" />
            </g>
          </svg>

          {/* City Skyline Buildings */}
          <div className="relative z-0 mt-auto flex items-end justify-between px-1 gap-1">
            {/* Building 1 */}
            <div className="w-10 h-20 bg-[#1e40af] rounded-t-sm p-1 grid grid-cols-2 gap-1 shrink-0">
              <div className="w-2.5 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-2.5 h-2 bg-white rounded-[1px]" />
              <div className="w-2.5 h-2 bg-white rounded-[1px]" />
              <div className="w-2.5 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-2.5 h-2 bg-white rounded-[1px]" />
              <div className="w-2.5 h-2 bg-white rounded-[1px]" />
            </div>

            {/* Building 2 */}
            <div className="w-12 h-26 bg-[#1e3a8a] rounded-t-sm p-1 grid grid-cols-2 gap-1 shrink-0">
              <div className="w-3 h-2 bg-white rounded-[1px]" />
              <div className="w-3 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-3 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-3 h-2 bg-white rounded-[1px]" />
              <div className="w-3 h-2 bg-white rounded-[1px]" />
              <div className="w-3 h-2 bg-[#facc15] rounded-[1px]" />
            </div>

            {/* Building 3 */}
            <div className="w-10 h-18 bg-[#2563eb] rounded-t-sm p-1 grid grid-cols-2 gap-1 shrink-0">
              <div className="w-2.5 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-2.5 h-2 bg-white rounded-[1px]" />
              <div className="w-2.5 h-2 bg-white rounded-[1px]" />
              <div className="w-2.5 h-2 bg-[#facc15] rounded-[1px]" />
            </div>

            {/* Building 4 */}
            <div className="w-12 h-24 bg-[#0f2963] rounded-t-sm p-1 grid grid-cols-2 gap-1 shrink-0">
              <div className="w-3 h-2 bg-white rounded-[1px]" />
              <div className="w-3 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-3 h-2 bg-white rounded-[1px]" />
              <div className="w-3 h-2 bg-white rounded-[1px]" />
              <div className="w-3 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-3 h-2 bg-white rounded-[1px]" />
            </div>

            {/* Building 5 */}
            <div className="w-9 h-16 bg-[#1d4ed8] rounded-t-sm p-1 grid grid-cols-2 gap-1 shrink-0">
              <div className="w-2 h-2 bg-white rounded-[1px]" />
              <div className="w-2 h-2 bg-[#facc15] rounded-[1px]" />
              <div className="w-2 h-2 bg-white rounded-[1px]" />
              <div className="w-2 h-2 bg-white rounded-[1px]" />
            </div>
          </div>

          {/* Road with Truck */}
          <div className="relative z-10 -mx-2 -mb-2 bg-[#1e293b] pt-1 pb-1.5 px-2">
            {/* Road dashed center line */}
            <div className="w-full border-b border-dashed border-white/60 mb-1" />

            {/* Truck on Road */}
            <div className="w-28 mx-auto -mt-3.5">
              <svg viewBox="0 0 160 50" className="w-full h-auto drop-shadow-sm" fill="none">
                <rect x="5" y="6" width="95" height="28" fill="#FFFFFF" rx="2" />
                <rect x="5" y="20" width="95" height="14" fill="#1C58CA" rx="0" />
                <path d="M5 24 L28 6 L38 6 L15 24 Z" fill="#ff7824" />
                <path d="M100 12 L120 12 C125 12 130 16 133 21 L136 28 L136 36 L100 36 Z" fill="#ff7824" />
                <path d="M106 15 L120 15 C123 15 125 17 127 20 L128 24 L106 24 Z" fill="#dbeafe" />
                <rect x="5" y="34" width="133" height="3" fill="#072460" rx="1" />
                <circle cx="24" cy="38" r="6.5" fill="#072460" />
                <circle cx="24" cy="38" r="3" fill="#FFFFFF" />
                <circle cx="42" cy="38" r="6.5" fill="#072460" />
                <circle cx="42" cy="38" r="3" fill="#FFFFFF" />
                <circle cx="118" cy="38" r="6.5" fill="#072460" />
                <circle cx="118" cy="38" r="3" fill="#FFFFFF" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom capsule bar */}
        <div className="w-28 sm:w-32 h-2 sm:h-2.5 bg-[#dbeafe] rounded-full mt-2 sm:mt-2.5 mx-auto" />
      </div>

      {/* ========================================================================= */}
      {/* CARD 2: TOP-RIGHT CARD (Cold Chain + Snowflakes + -18°C + Reefer Truck)   */}
      {/* ========================================================================= */}
      <div className="absolute top-5 right-2 sm:right-4 w-[240px] sm:w-[270px] bg-white rounded-[24px] sm:rounded-[28px] p-2.5 sm:p-3 shadow-[0_12px_32px_rgba(4,18,50,0.32),0_4px_12px_rgba(0,0,0,0.15)] border border-white/60 transform rotate-[7deg] hover:rotate-[5deg] transition-all duration-300 z-10">
        {/* Inner Graphic */}
        <div className="relative h-32 sm:h-36 bg-gradient-to-b from-[#dce8fa] via-[#e2edfc] to-[#cbdcf5] rounded-[16px] sm:rounded-[18px] overflow-hidden p-2 flex flex-col justify-between">
          {/* -18°C Badge */}
          <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 bg-[#0a1931] text-white text-[11px] font-black rounded-md tracking-wider shadow-sm z-20">
            -18°C
          </div>

          {/* Snowflakes */}
          <Snowflake className="w-4 h-4 text-[#3b82f6] absolute top-2.5 left-4 opacity-90" />
          <Snowflake className="w-3 h-3 text-[#3b82f6] absolute top-6 right-16 opacity-80" />
          <Snowflake className="w-3.5 h-3.5 text-[#3b82f6] absolute top-9 left-16 opacity-75" />

          {/* Ground & Reefer Truck */}
          <div className="mt-auto relative z-10 pt-4">
            <svg viewBox="0 0 170 65" className="w-full h-auto drop-shadow-sm" fill="none">
              <rect x="5" y="8" width="105" height="34" fill="#FFFFFF" rx="3" />
              <rect x="5" y="24" width="105" height="18" fill="#1C58CA" rx="0" />
              <path d="M5 28 L30 8 L40 8 L15 28 Z" fill="#ff7824" />
              <text x="12" y="20" fill="#072460" fontSize="10" fontWeight="900">
                EasyFly
              </text>
              <text x="50" y="20" fill="#ff7824" fontSize="5.5" fontWeight="800">
                LOGISTICS
              </text>
              {/* Snowflake icon badge on truck */}
              <rect x="85" y="10" width="18" height="16" rx="2.5" fill="#ebf2ff" stroke="#93c5fd" strokeWidth="1" />
              <path
                d="M94 13 L94 23 M89 18 L99 18 M91 15 L97 21 M91 21 L97 15"
                stroke="#2563eb"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Cabin */}
              <path d="M110 14 L134 14 C140 14 146 18 149 24 L153 32 L153 42 L110 42 Z" fill="#ff7824" />
              <path d="M118 17 L134 17 C137 17 140 19 142 23 L144 27 L118 27 Z" fill="#dbeafe" />
              <rect x="5" y="42" width="150" height="3" fill="#072460" rx="1.5" />
              <circle cx="26" cy="46" r="7" fill="#072460" />
              <circle cx="26" cy="46" r="3.5" fill="#FFFFFF" />
              <circle cx="46" cy="46" r="7" fill="#072460" />
              <circle cx="46" cy="46" r="3.5" fill="#FFFFFF" />
              <circle cx="132" cy="46" r="7" fill="#072460" />
              <circle cx="132" cy="46" r="3.5" fill="#FFFFFF" />
            </svg>
          </div>
        </div>

        {/* Bottom capsule bar */}
        <div className="w-28 sm:w-32 h-2 sm:h-2.5 bg-[#dbeafe] rounded-full mt-2 sm:mt-2.5 mx-auto" />
      </div>

      {/* ========================================================================= */}
      {/* CARD 3: BOTTOM-CENTER FRONT CARD (Airplane + Sun + Clouds + EasyFly Cargo)*/}
      {/* ========================================================================= */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[260px] sm:w-[300px] bg-white rounded-[26px] sm:rounded-[30px] p-3 sm:p-3.5 shadow-[0_14px_35px_rgba(4,18,50,0.42),0_4px_14px_rgba(0,0,0,0.2)] border border-white/80 transform -rotate-[3deg] hover:rotate-0 transition-all duration-300 z-20">
        {/* Inner Graphic */}
        <div className="relative h-36 sm:h-40 bg-gradient-to-b from-[#2563eb] via-[#3b82f6] to-[#93c5fd] rounded-[18px] sm:rounded-[20px] overflow-hidden p-3 flex items-center justify-center">
          {/* Orange Sun Circle on Right */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#ff7824] absolute top-4 right-6 shadow-sm" />

          {/* Speed Trails */}
          <div className="absolute left-4 top-16 flex flex-col gap-1.5 opacity-80">
            <div className="w-10 h-[2px] bg-white rounded-full" />
            <div className="w-7 h-[1.5px] bg-white rounded-full ml-3" />
          </div>

          {/* Soaring EasyFly Cargo Jet */}
          <div className="relative z-10 transform -rotate-6">
            <svg viewBox="0 0 180 75" className="w-48 sm:w-54 h-auto drop-shadow-md" fill="none">
              <path
                d="M 15 38 C 15 38, 32 22, 90 20 C 148 18, 170 27, 170 38 C 170 40, 148 41, 90 40 C 32 39, 15 38, 15 38 Z"
                fill="#FFFFFF"
              />
              <path
                d="M 15 38 C 15 38, 32 40, 90 40 C 148 41, 170 38, 170 38 C 170 46, 148 51, 90 48 C 32 46, 15 38, 15 38 Z"
                fill="#FF7824"
              />
              <path d="M 158 29 L 165 33 L 158 35 Z" fill="#0B1E46" />
              <circle cx="146" cy="31" r="1.6" fill="#0B1E46" />
              <circle cx="140" cy="31" r="1.6" fill="#0B1E46" />
              <circle cx="134" cy="31" r="1.6" fill="#0B1E46" />
              <circle cx="128" cy="31" r="1.6" fill="#0B1E46" />
              <circle cx="122" cy="31" r="1.6" fill="#0B1E46" />
              <circle cx="116" cy="31" r="1.6" fill="#0B1E46" />
              <text
                x="64"
                y="33"
                fill="#0B1E46"
                fontSize="8"
                fontWeight="900"
                fontFamily="sans-serif"
              >
                EasyFly Cargo
              </text>
              <path d="M 82 37 L 120 62 L 108 64 L 74 41 Z" fill="#FF7824" />
              <path d="M 82 37 L 114 13 L 122 14 L 90 35 Z" fill="#E1EAFA" />
              <path d="M 88 41 L 102 50 L 96 51 L 84 43 Z" fill="#1C58CA" />
              <path d="M 28 36 L 12 10 L 26 10 L 40 35 Z" fill="#FF7824" />
            </svg>
          </div>

          {/* Fluffy Clouds at Bottom */}
          <div className="absolute -bottom-3 -left-3 flex items-center opacity-95">
            <div className="w-12 h-12 rounded-full bg-white" />
            <div className="w-18 h-18 rounded-full bg-white -ml-6 -mt-2" />
            <div className="w-12 h-12 rounded-full bg-white -ml-5" />
          </div>
          <div className="absolute bottom-1 right-8 flex items-center opacity-90">
            <div className="w-10 h-10 rounded-full bg-white" />
            <div className="w-14 h-14 rounded-full bg-white -ml-5 -mt-1" />
            <div className="w-10 h-10 rounded-full bg-white -ml-4" />
          </div>
        </div>

        {/* Bottom capsule bar */}
        <div className="w-36 sm:w-44 h-2.5 sm:h-3 bg-[#dbeafe] rounded-full mt-2.5 sm:mt-3 mx-auto" />
      </div>
    </div>
  );
}
