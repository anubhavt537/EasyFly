import React from "react";

interface HeroGlobeProps {
  className?: string;
}

export function HeroGlobe({ className = "" }: HeroGlobeProps) {
  return (
    <svg
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full drop-shadow-[0_0_50px_rgba(53,128,249,0.35)] overflow-visible ${className}`}
    >
      <defs>
        {/* Globe 3D Spherical Radial Gradient with exact #3580F9 Globe Blue */}
        <radialGradient
          id="globeGradient"
          cx="36%"
          cy="32%"
          r="68%"
          fx="30%"
          fy="28%"
        >
          <stop offset="0%" stopColor="#5CA0FF" />
          <stop offset="35%" stopColor="#3580F9" />
          <stop offset="75%" stopColor="#206BE6" />
          <stop offset="100%" stopColor="#1452BD" />
        </radialGradient>

        {/* Soft Outer Glow Filter */}
        <filter id="globeOuterGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Clip Path for 3D Earth Sphere */}
        <clipPath id="globeSphereClip">
          <circle cx="250" cy="250" r="185" />
        </clipPath>
      </defs>

      {/* MULTIPLE LIGHTING GLOW LAYERS BEHIND SPHERE */}
      <circle
        cx="250"
        cy="250"
        r="215"
        fill="rgba(53, 128, 249, 0.2)"
        filter="url(#globeOuterGlowFilter)"
      />
      <circle
        cx="250"
        cy="250"
        r="198"
        fill="rgba(53, 128, 249, 0.3)"
      />
      <circle
        cx="250"
        cy="250"
        r="187"
        stroke="#206BE6"
        strokeWidth="3"
        fill="none"
        strokeOpacity="0.8"
      />

      {/* MAIN GLOBE SPHERE BASE (#3580F9) */}
      <circle
        cx="250"
        cy="250"
        r="185"
        fill="url(#globeGradient)"
        stroke="#60A5FA"
        strokeWidth="2"
        strokeOpacity="0.6"
      />

      {/* ELEMENTS INSIDE SPHERE CLIP PATH */}
      <g clipPath="url(#globeSphereClip)">
        {/* UPPER-LEFT LIGHTING HIGHLIGHT OVERLAY */}
        <ellipse
          cx="190"
          cy="180"
          rx="120"
          ry="90"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />

        {/* GLOBE LATITUDE CURVES */}
        <ellipse
          cx="250"
          cy="250"
          rx="185"
          ry="65"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="185"
          ry="125"
          stroke="rgba(255,255,255,0.20)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="185"
          ry="165"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
          fill="none"
        />

        {/* GLOBE LONGITUDE CURVES */}
        <ellipse
          cx="250"
          cy="250"
          rx="65"
          ry="185"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="125"
          ry="185"
          stroke="rgba(255,255,255,0.20)"
          strokeWidth="1"
          fill="none"
        />
        <ellipse
          cx="250"
          cy="250"
          rx="165"
          ry="185"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
          fill="none"
        />

        {/* VECTOR EARTH CONTINENTS (#DCE8FD Land Surface + Crisp White Internal Features) */}
        <g fill="#DCE8FD" stroke="#FFFFFF" strokeWidth="1.25" strokeLinejoin="round">
          {/* NORTH AMERICA */}
          <path d="M 68 82 L 84 90 L 96 84 L 106 100 L 124 108 L 134 124 L 126 136 L 116 134 L 104 146 L 100 164 L 106 180 L 110 196 L 98 192 L 84 174 L 68 148 Z" />

          {/* GREENLAND */}
          <path d="M 150 72 L 166 66 L 180 76 L 174 94 L 158 100 L 146 88 Z" />

          {/* SOUTH AMERICA */}
          <path d="M 110 210 L 126 216 L 140 224 L 160 240 L 174 260 L 170 280 L 162 300 L 150 324 L 140 310 L 144 272 L 134 246 L 116 228 Z" />

          {/* BRITISH ISLES */}
          <path d="M 190 120 L 194 116 L 198 120 L 196 128 L 202 135 L 197 140 L 192 138 L 189 128 Z" />
          <path d="M 183 125 L 187 122 L 189 128 L 185 132 Z" />

          {/* SCANDINAVIA */}
          <path d="M 226 78 L 234 74 L 242 82 L 244 94 L 240 106 L 232 114 L 226 110 L 224 98 L 227 88 Z" />

          {/* CONTINENTAL EUROPE */}
          <path d="M 186 180 L 176 176 L 174 166 L 178 158 L 190 156 L 196 148 L 204 140 L 214 136 L 224 138 L 234 132 L 246 134 L 254 142 L 268 156 L 262 170 L 252 184 L 242 176 L 238 184 L 230 174 L 222 164 L 212 162 L 204 166 L 198 165 L 192 176 Z" />

          {/* AFRICA */}
          <path d="M 186 184 L 204 182 L 225 180 L 236 192 L 252 194 L 268 190 L 282 192 L 284 196 L 292 212 L 310 236 L 334 246 L 324 270 L 314 286 L 305 316 L 285 344 L 262 366 L 250 358 L 240 334 L 232 304 L 228 278 L 218 258 L 196 250 L 174 248 L 154 238 L 142 220 L 150 204 L 166 194 L 176 188 Z" />

          {/* MADAGASCAR */}
          <path d="M 326 310 L 332 304 L 336 322 L 328 338 L 324 328 Z" />

          {/* ARABIAN PENINSULA */}
          <path d="M 284 196 L 296 190 L 308 198 L 324 212 L 332 222 L 334 232 L 322 236 L 310 236 L 292 212 Z" />

          {/* ASIA / EURASIA */}
          <path d="M 270 156 L 280 148 L 295 142 L 320 120 L 350 112 L 390 118 L 425 145 L 435 180 L 418 210 L 388 242 L 355 252 L 340 232 L 328 214 L 305 198 L 288 182 L 276 172 Z" />
        </g>

        {/* INNER REGIONAL DIVIDERS */}
        <g stroke="#FFFFFF" strokeWidth="1.25" strokeOpacity="0.9" fill="none">
          {/* Africa Regional Dividers */}
          <path d="M 186 184 C 220 205, 255 208, 282 192" />
          <path d="M 142 220 C 178 226, 202 240, 218 258" />
          <path d="M 218 258 C 248 270, 278 290, 285 344" />
          <path d="M 284 196 C 288 230, 300 270, 314 286" />
          <path d="M 228 278 C 250 295, 258 330, 262 366" />

          {/* Europe Regional Dividers */}
          <path d="M 198 165 C 210 155, 216 145, 214 136" />
          <path d="M 224 138 C 235 152, 240 162, 242 176" />

          {/* Middle East & Asia Dividers */}
          <path d="M 296 190 C 304 210, 314 225, 322 236" />
          <path d="M 320 120 C 335 160, 355 195, 388 242" />
        </g>
      </g>
    </svg>
  );
}
