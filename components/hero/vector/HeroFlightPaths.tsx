import React from "react";

interface HeroFlightPathsProps {
  className?: string;
}

export function HeroFlightPaths({ className = "" }: HeroFlightPathsProps) {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full pointer-events-none overflow-visible ${className}`}
    >
      <defs>
        {/* Subtle Orange Glow Filter for Flight Routes */}
        <filter id="routeOrangeGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#FD7D20" floodOpacity="0.6" />
        </filter>
      </defs>

      <g filter="url(#routeOrangeGlow)">
        {/* Route 1: Europe (Rotterdam) -> Middle East / Asia */}
        <path
          d="M 210 136 C 240 100, 290 130, 322 212"
          stroke="#FD7D20"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          fill="none"
          strokeLinecap="round"
          className="animate-flight-path"
        />

        {/* Route 2: Europe (Rotterdam) -> Southern Africa */}
        <path
          d="M 210 136 C 222 200, 240 280, 262 352"
          stroke="#FD7D20"
          strokeWidth="2.5"
          strokeDasharray="6 6"
          fill="none"
          strokeLinecap="round"
          className="animate-flight-path"
        />

        {/* LOCATION MARKER 1: Europe / Rotterdam (Origin) - 3 Layered Marker */}
        <g transform="translate(210, 136)" className="animate-pulse-glow">
          {/* Layer 1: Large transparent orange circle */}
          <circle r="13" fill="rgba(253,125,32,0.20)" />
          {/* Layer 2: Solid orange circle */}
          <circle r="8" fill="#FD7D20" />
          {/* Layer 3: Small white center */}
          <circle r="3.5" fill="#FFFFFF" />
        </g>

        {/* LOCATION MARKER 2: Middle East / Dubai / Asia */}
        <g transform="translate(322, 212)" className="animate-pulse-glow">
          <circle r="12" fill="rgba(253,125,32,0.20)" />
          <circle r="7.5" fill="#FD7D20" />
          <circle r="3" fill="#FFFFFF" />
        </g>

        {/* LOCATION MARKER 3: Southern Africa */}
        <g transform="translate(262, 352)" className="animate-pulse-glow">
          <circle r="12" fill="rgba(253,125,32,0.20)" />
          <circle r="7.5" fill="#FD7D20" />
          <circle r="3" fill="#FFFFFF" />
        </g>
      </g>
    </svg>
  );
}
