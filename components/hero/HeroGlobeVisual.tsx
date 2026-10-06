import React from "react";
import { HeroGlobe } from "@/components/hero/vector/HeroGlobe";
import { HeroFlightPaths } from "@/components/hero/vector/HeroFlightPaths";
import { HeroAirplane } from "@/components/hero/vector/HeroAirplane";
import {
  TopRightCustomsCard,
  BottomLeftShipmentCard,
  BottomRightOnTimeCard,
} from "@/components/hero/vector/HeroFloatingCards";

export function HeroGlobeVisual() {
  return (
    <div className="relative w-full max-w-xl lg:max-w-none flex items-center justify-center py-6 select-none">
      {/* Soft Electric Blue Radial Glow Behind Globe */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(65,145,255,0.45),transparent_42%)] blur-2xl -z-10 pointer-events-none" />

      {/* Top Left Cloud Silhouette */}
      <div className="absolute -top-12 left-0 sm:-left-6 z-0 pointer-events-none opacity-30">
        <svg className="w-28 sm:w-36 h-auto fill-white/80" viewBox="0 0 120 60">
          <path d="M 20 45 C 10 45, 5 32, 18 24 C 18 12, 35 6, 52 14 C 64 6, 82 10, 88 22 C 100 22, 108 30, 106 42 C 106 45, 100 45, 95 45 Z" />
        </svg>
      </div>

      {/* Top Right Cloud Silhouette */}
      <div className="absolute -top-6 right-2 sm:right-10 z-0 pointer-events-none opacity-25">
        <svg className="w-24 sm:w-32 h-auto fill-white/80" viewBox="0 0 120 60">
          <path d="M 20 45 C 10 45, 5 32, 18 24 C 18 12, 35 6, 52 14 C 64 6, 82 10, 88 22 C 100 22, 108 30, 106 42 C 106 45, 100 45, 95 45 Z" />
        </svg>
      </div>

      {/* Main Globe Container */}
      <div className="relative w-[330px] sm:w-[440px] lg:w-[490px] aspect-square flex items-center justify-center">
        {/* CIRCULAR ORBITAL ARCS (2 Concentric Ring Lines Behind Globe) */}
        <svg
          viewBox="0 0 600 600"
          className="absolute inset-[-50px] sm:inset-[-60px] w-[calc(100%+100px)] sm:w-[calc(100%+120px)] h-[calc(100%+100px)] sm:h-[calc(100%+120px)] pointer-events-none -z-10 overflow-visible"
        >
          {/* Ring Line 1 (Inner Dashed) */}
          <circle
            cx="300"
            cy="300"
            r="230"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            strokeDasharray="6 6"
            fill="none"
          />
          {/* Ring Line 2 (Outer Solid) */}
          <circle
            cx="300"
            cy="300"
            r="315"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        {/* 1. SEPARATE CARGO AIRPLANE (Floating top-left above Globe horizon matching Reference Image) */}
        <div className="absolute -top-8 sm:-top-6 -left-0 sm:-left-22 z-30 animate-float">
          <HeroAirplane />
        </div>

        {/* 2. SEPARATE GLOBE SPHERE BASE */}
        <div className="relative w-full h-full flex items-center justify-center">
          <HeroGlobe />

          {/* 3. SEPARATE FLIGHT PATHS & LOCATION MARKERS */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            <HeroFlightPaths />
          </div>
        </div>

        {/* 4. THREE SEPARATE FLOATING INFORMATION CARDS */}
        {/* Card 1: Customs Cleared (Top Right above Globe Horizon) */}
        <TopRightCustomsCard className="absolute -top-4 sm:top-6 -right-2 sm:-right-6 animate-float-delayed z-20" />

        {/* Card 2: EF-20418 Rotterdam to Chicago (Center-Left) */}
        <BottomLeftShipmentCard className="absolute top-[65%] -translate-y-1/2 -left-4 sm:-left-10 animate-float z-20" />

        {/* Card 3: 99.2% On-Time Delivery (Bottom Right) */}
        <BottomRightOnTimeCard className="absolute bottom-2 sm:bottom-6 -right-2 sm:-right-6 animate-float-delayed z-20" />
      </div>
    </div>
  );
}
