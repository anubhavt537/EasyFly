"use client";

import React, { useState } from "react";

interface CityNode {
  id: string;
  name: string;
  x: number;
  y: number;
  code: string;
}

/**
 * Coordinates live in the SVG's own viewBox space ("90 225 1100 440"),
 * so the continent outlines, cities and routes all share one system.
 */
const CITIES: CityNode[] = [
  { id: "lax", name: "Los Angeles", x: 248, y: 393, code: "LAX" },
  { id: "jfk", name: "New York", x: 385, y: 372, code: "JFK" },
  { id: "gru", name: "São Paulo", x: 471, y: 572, code: "GRU" },
  { id: "lhr", name: "London", x: 616, y: 339, code: "LHR" },
  { id: "jnb", name: "Johannesburg", x: 703, y: 579, code: "JNB" },
  { id: "dxb", name: "Dubai", x: 787, y: 421, code: "DXB" },
  { id: "pvg", name: "Shanghai", x: 993, y: 403, code: "PVG" },
  { id: "sin", name: "Singapore", x: 939, y: 494, code: "SIN" },
  { id: "syd", name: "Sydney", x: 1086, y: 604, code: "SYD" },
];

const ROUTES: string[] = [
  "M 248 393 Q 620 78 993 403", // Los Angeles -> Shanghai (long arc over the top)
  "M 385 372 Q 500 234 616 339", // New York -> London
  "M 616 339 Q 680 235 787 421", // London -> Dubai
  "M 787 421 Q 860 327 939 494", // Dubai -> Singapore
  "M 939 494 Q 1030 385 1086 604", // Singapore -> Sydney
  "M 471 572 Q 587 470 703 579", // São Paulo -> Johannesburg
];

export function GlobalMapInteractive() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-7xl mx-auto select-none">
      <div className="relative w-full aspect-[2.5/1] flex items-center justify-center">
        <svg
          viewBox="90 225 1100 440"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Dot pattern in #265cb2 */}
            <pattern
              id="dotGrid"
              x="0"
              y="0"
              width="11"
              height="11"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="5.5" cy="5.5" r="3.3" fill="#265cb2" />
            </pattern>

            {/* Orange Glow Filter */}
            <filter id="orangeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Continents mask: white = dots visible */}
            <mask id="continentMask" maskUnits="userSpaceOnUse" x="90" y="225" width="1100" height="440">
              <rect x="90" y="225" width="1100" height="440" fill="black" />
              <g fill="white">
                {/* North America */}
                <path d="M100,290 L180,285 L260,280 L330,282 L400,305 L440,310 L430,335 L405,350 L395,380 L370,395 L360,420 L345,440 L355,462 L335,448 L320,430 L300,440 L280,430 L262,408 L240,395 L222,380 L215,350 L180,320 L150,305 L100,300 Z" />
                {/* Greenland / Arctic */}
                <path d="M400,255 L480,248 L555,250 L555,290 L520,300 L470,300 L430,305 L405,285 Z" />
                {/* South America */}
                <path d="M372,465 L420,462 L460,478 L500,515 L505,540 L480,575 L450,600 L430,625 L410,640 L395,640 L390,600 L380,570 L370,530 L368,490 Z" />
                {/* UK & Ireland */}
                <path d="M598,322 L640,325 L645,350 L605,352 Z" />
                {/* Scandinavia */}
                <path d="M650,262 L705,258 L715,300 L675,310 Z" />
                {/* Europe */}
                <path d="M588,370 L600,355 L650,355 L690,335 L740,330 L760,350 L765,380 L740,395 L700,395 L660,385 L640,400 L600,395 Z" />
                {/* Africa */}
                <path d="M570,430 L590,400 L650,395 L700,400 L745,400 L760,420 L785,450 L765,480 L745,520 L730,570 L715,600 L690,610 L665,600 L655,560 L650,520 L620,500 L600,480 L570,470 Z" />
                {/* Madagascar */}
                <path d="M748,540 L765,545 L760,590 L745,585 Z" />
                {/* Asia (Russia, Central Asia, China) */}
                <path d="M645,300 L720,290 L780,285 L880,268 L1000,268 L1060,290 L1170,293 L1170,302 L1085,320 L1060,350 L1040,380 L1010,400 L990,425 L960,445 L930,460 L900,455 L880,440 L860,450 L840,430 L800,440 L770,430 L760,400 L740,390 L745,350 L720,335 L700,330 L660,330 L645,310 Z" />
                {/* Arabian Peninsula */}
                <path d="M730,400 L780,400 L800,440 L770,450 L745,430 Z" />
                {/* India */}
                <path d="M800,430 L860,430 L880,455 L865,475 L850,455 L820,440 Z" />
                {/* Japan */}
                <path d="M1075,340 L1095,330 L1100,360 L1080,370 Z" />
                {/* Southeast Asia */}
                <path d="M940,455 L960,450 L965,480 L945,500 L930,500 Z" />
                {/* Indonesia */}
                <path d="M950,500 L1030,505 L1050,520 L960,520 Z" />
                {/* Papua */}
                <path d="M1020,505 L1075,515 L1070,535 L1030,525 Z" />
                {/* Australia */}
                <path d="M970,560 L1000,545 L1050,540 L1075,550 L1100,580 L1095,610 L1070,620 L1020,615 L985,600 L968,580 Z" />
                {/* New Zealand */}
                <path d="M1120,625 L1135,630 L1128,645 Z" />
              </g>
            </mask>
          </defs>

          {/* Dotted continents */}
          <rect
            x="90"
            y="225"
            width="1100"
            height="440"
            fill="url(#dotGrid)"
            mask="url(#continentMask)"
          />

          {/* Flight routes */}
          {ROUTES.map((d) => (
            <path
              key={d}
              d={d}
              stroke="#ff7824"
              strokeWidth="1.6"
              strokeDasharray="4 3"
              fill="none"
            />
          ))}

          {/* City nodes & labels */}
          {CITIES.map((city) => {
            const isHovered = hoveredCity === city.id;
            return (
              <g
                key={city.id}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredCity(city.id)}
                onMouseLeave={() => setHoveredCity(null)}
              >
                <circle cx={city.x} cy={city.y} r="12" fill="#ff7824" fillOpacity="0.18" />
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="7"
                  fill="#ff7824"
                  fillOpacity="0.35"
                  className={isHovered ? "animate-ping" : ""}
                  style={{ transformOrigin: `${city.x}px ${city.y}px` }}
                />
                <circle cx={city.x} cy={city.y} r="4.5" stroke="#ff7824" strokeWidth="1.2" fill="none" />
                <circle cx={city.x} cy={city.y} r="2.6" fill="#ff7824" filter="url(#orangeGlow)" />

                <text
                  x={city.x}
                  y={city.y - 19}
                  textAnchor="middle"
                  fill="white"
                  fontSize="11.5"
                  fontWeight="500"
                  className="font-sans select-none"
                >
                  {city.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}