interface IllustrationProps {
  type: string;
}

export function ServiceIllustration({ type }: IllustrationProps) {
  switch (type) {
    case "air-freight":
      return (
        <div className="relative w-full h-44 bg-gradient-to-b from-[#4485f6] to-[#7db4fc] overflow-hidden flex items-center justify-center">
          {/* Soft cloud shapes in background */}
          <div className="absolute top-4 left-6 w-20 h-8 bg-white/30 rounded-full blur-[1px]" />
          <div className="absolute bottom-6 left-4 w-28 h-10 bg-white/40 rounded-full" />
          <div className="absolute top-6 right-8 w-24 h-9 bg-white/30 rounded-full" />
          <div className="absolute bottom-4 right-10 w-32 h-10 bg-white/40 rounded-full" />

          {/* Airplane Vector Illustration */}
          <svg
            viewBox="0 0 240 100"
            className="w-full h-full drop-shadow-md relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Trailing Dotted Flight Path */}
            <path
              d="M20 78 Q70 70 120 62"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Fuselage (Main Body) */}
            <path
              d="M40 70 L195 48 C208 46 215 50 215 54 C215 58 200 62 185 64 L40 76 Z"
              fill="#FFFFFF"
            />

            {/* Orange Tail Fin */}
            <path d="M40 70 L28 42 L48 42 L56 68 Z" fill="#FD7D20" />

            {/* Jet Engines (Blue & Orange) */}
            <rect x="80" y="65" width="22" height="6" fill="#1C58CA" rx="3" />
            <rect x="140" y="60" width="18" height="5" fill="#1C58CA" rx="2.5" />

            {/* Wings */}
            <path d="M110 63 L145 84 L135 86 L95 65 Z" fill="#F1F5F9" />
            <path d="M125 57 L145 28 L155 29 L132 56 Z" fill="#E2E8F0" />

            {/* Cockpit Window & Windows Line */}
            <path d="M198 51 L208 52 C210 53 208 55 204 55 L198 54 Z" fill="#0E2F6F" />
            <circle cx="178" cy="56" r="1.5" fill="#0E2F6F" />
            <circle cx="170" cy="57" r="1.5" fill="#0E2F6F" />
            <circle cx="162" cy="58" r="1.5" fill="#0E2F6F" />

            {/* Text on plane */}
            <text
              x="80"
              y="61"
              fill="#0E2F6F"
              fontSize="6.5"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              EasyFly Cargo
            </text>
          </svg>
        </div>
      );

    case "ocean-freight":
      return (
        <div className="relative w-full h-44 bg-gradient-to-b from-[#60a5fa] to-[#93c5fd] overflow-hidden flex items-center justify-center">
          {/* Sky background & Sun */}
          <div className="absolute top-4 right-12 w-10 h-10 rounded-full bg-amber-300/60 blur-[2px]" />

          {/* Ocean Water Layer */}
          <div className="absolute bottom-0 inset-x-0 h-14 bg-[#1d4ed8]">
            <svg
              viewBox="0 0 400 20"
              className="w-full h-4 text-[#1d4ed8] absolute -top-3 left-0"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M 0 10 Q 50 0 100 10 T 200 10 T 300 10 T 400 10 L 400 20 L 0 20 Z" />
            </svg>
          </div>

          {/* Container Ship Vector */}
          <svg
            viewBox="0 0 240 110"
            className="w-full h-full drop-shadow-lg relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Containers Stack */}
            {/* Bottom Row */}
            <rect x="45" y="46" width="16" height="12" fill="#FD7D20" rx="1" />
            <rect x="63" y="46" width="16" height="12" fill="#2563EB" rx="1" />
            <rect x="81" y="46" width="16" height="12" fill="#FD7D20" rx="1" />
            <rect x="99" y="46" width="16" height="12" fill="#2563EB" rx="1" />
            <rect x="117" y="46" width="16" height="12" fill="#FD7D20" rx="1" />
            <rect x="135" y="46" width="16" height="12" fill="#2563EB" rx="1" />
            <rect x="153" y="46" width="16" height="12" fill="#FD7D20" rx="1" />

            {/* Top Row */}
            <rect x="54" y="32" width="16" height="12" fill="#2563EB" rx="1" />
            <rect x="72" y="32" width="16" height="12" fill="#FD7D20" rx="1" />
            <rect x="90" y="32" width="16" height="12" fill="#2563EB" rx="1" />
            <rect x="108" y="32" width="16" height="12" fill="#FD7D20" rx="1" />
            <rect x="126" y="32" width="16" height="12" fill="#2563EB" rx="1" />
            <rect x="144" y="32" width="16" height="12" fill="#FD7D20" rx="1" />

            {/* Bridge / Tower */}
            <rect x="175" y="28" width="22" height="30" fill="#FFFFFF" rx="2" />
            <rect x="180" y="33" width="12" height="4" fill="#38BDF8" rx="0.5" />
            <rect x="188" y="18" width="3" height="10" fill="#FD7D20" />
            <line x1="184" y1="18" x2="195" y2="18" stroke="#FD7D20" strokeWidth="2" />

            {/* Ship Hull (Navy with Orange Stripe) */}
            <path
              d="M25 60 L45 80 L195 80 L215 60 Z"
              fill="#0E2F6F"
            />
            <path d="M35 70 L45 80 L195 80 L205 70 Z" fill="#FD7D20" />
          </svg>
        </div>
      );

    case "road-rail":
      return (
        <div className="relative w-full h-44 bg-gradient-to-b from-[#60a5fa] to-[#93c5fd] overflow-hidden flex items-center justify-center">
          {/* Cloud in sky */}
          <div className="absolute top-5 right-6 w-20 h-7 bg-white/40 rounded-full" />

          {/* Road at bottom */}
          <div className="absolute bottom-0 inset-x-0 h-12 bg-[#1e293b] border-t-2 border-[#334155] flex items-center justify-center">
            <div className="w-full border-t-2 border-dashed border-white/60" />
          </div>

          {/* EasyFly Semi Truck Illustration */}
          <svg
            viewBox="0 0 240 100"
            className="w-full h-full drop-shadow-xl relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Trailer Body */}
            <rect x="40" y="32" width="112" height="40" fill="#FFFFFF" rx="3" />
            <rect x="40" y="55" width="112" height="17" fill="#1C58CA" />
            <path d="M40 58 L68 32 L78 32 L50 58 Z" fill="#FD7D20" />

            {/* EasyFly LOGISTICS Wordmark on Trailer */}
            <text
              x="50"
              y="48"
              fill="#0E2F6F"
              fontSize="10"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              EasyFly
            </text>
            <text
              x="92"
              y="48"
              fill="#FD7D20"
              fontSize="6"
              fontWeight="bold"
              fontFamily="sans-serif"
              letterSpacing="0.4"
            >
              LOGISTICS
            </text>

            {/* Cabin */}
            <path
              d="M152 40 L180 40 C187 40 193 45 197 53 L200 62 L200 72 L152 72 Z"
              fill="#FD7D20"
            />
            {/* Windshield */}
            <path
              d="M162 44 L180 44 C184 44 187 47 189 51 L191 56 L162 56 Z"
              fill="#103784"
            />

            {/* Wheels */}
            <circle cx="62" cy="72" r="8" fill="#0E2F6F" />
            <circle cx="62" cy="72" r="3.5" fill="#1C58CA" />
            <circle cx="82" cy="72" r="8" fill="#0E2F6F" />
            <circle cx="82" cy="72" r="3.5" fill="#1C58CA" />
            <circle cx="178" cy="72" r="8" fill="#0E2F6F" />
            <circle cx="178" cy="72" r="3.5" fill="#1C58CA" />
          </svg>
        </div>
      );

    case "warehousing":
      return (
        <div className="relative w-full h-44 bg-gradient-to-b from-[#7db4fc] to-[#bae6fd] overflow-hidden flex items-center justify-center">
          {/* Sun in sky */}
          <div className="absolute top-4 right-12 w-16 h-16 rounded-full bg-amber-200/50 blur-sm" />

          {/* Warehouse Facility Vector */}
          <svg
            viewBox="0 0 240 110"
            className="w-full h-full drop-shadow-md relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground base */}
            <rect x="0" y="88" width="240" height="22" fill="#E2E8F0" />

            {/* Warehouse building */}
            <rect x="40" y="44" width="160" height="44" fill="#FFFFFF" />
            <rect x="36" y="38" width="168" height="6" fill="#1C58CA" rx="1" />

            {/* Hub Header Badge */}
            <rect x="85" y="32" width="70" height="12" fill="#FD7D20" rx="3" />
            <text
              x="96"
              y="40.5"
              fill="#FFFFFF"
              fontSize="6.5"
              fontWeight="bold"
              fontFamily="sans-serif"
              letterSpacing="0.4"
            >
              EASYFLY HUB
            </text>

            {/* 3 Loading Bays */}
            {/* Bay 1 */}
            <rect x="52" y="52" width="34" height="36" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="65" y="48" width="8" height="6" fill="#1C58CA" rx="1" />
            <text x="68" y="53" fill="#FFFFFF" fontSize="4.5" fontWeight="bold">1</text>
            <line x1="53" y1="60" x2="85" y2="60" stroke="#E2E8F0" />
            <line x1="53" y1="68" x2="85" y2="68" stroke="#E2E8F0" />
            <line x1="53" y1="76" x2="85" y2="76" stroke="#E2E8F0" />

            {/* Bay 2 */}
            <rect x="103" y="52" width="34" height="36" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="116" y="48" width="8" height="6" fill="#FD7D20" rx="1" />
            <text x="119" y="53" fill="#FFFFFF" fontSize="4.5" fontWeight="bold">2</text>
            <line x1="104" y1="60" x2="136" y2="60" stroke="#E2E8F0" />
            <line x1="104" y1="68" x2="136" y2="68" stroke="#E2E8F0" />
            <line x1="104" y1="76" x2="136" y2="76" stroke="#E2E8F0" />
            <rect x="108" y="74" width="24" height="14" fill="#FD7D20" rx="1" />

            {/* Bay 3 */}
            <rect x="154" y="52" width="34" height="36" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
            <rect x="167" y="48" width="8" height="6" fill="#1C58CA" rx="1" />
            <text x="170" y="53" fill="#FFFFFF" fontSize="4.5" fontWeight="bold">3</text>
            <line x1="155" y1="60" x2="187" y2="60" stroke="#E2E8F0" />
            <line x1="155" y1="68" x2="187" y2="68" stroke="#E2E8F0" />
            <line x1="155" y1="76" x2="187" y2="76" stroke="#E2E8F0" />

            {/* Pallet with boxes outside Bay 1 */}
            <rect x="42" y="74" width="10" height="8" fill="#F59E0B" rx="0.5" />
            <rect x="48" y="70" width="8" height="8" fill="#D97706" rx="0.5" />
            <rect x="44" y="82" width="16" height="3" fill="#78350F" />
          </svg>
        </div>
      );

    case "last-mile-delivery":
      return (
        <div className="relative w-full h-44 bg-gradient-to-b from-[#3b82f6] to-[#60a5fa] overflow-hidden flex items-center justify-center">
          {/* City Skyline Buildings in Background */}
          <div className="absolute inset-x-0 bottom-10 flex items-end justify-center gap-2 opacity-90 px-4">
            <div className="w-9 h-28 bg-[#1e40af] rounded-t-sm p-1 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-amber-200/80 rounded-[1px]" />
                ))}
              </div>
            </div>
            <div className="w-11 h-34 bg-[#1e3a8a] rounded-t-sm p-1 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="w-2.5 h-2 bg-white/70 rounded-[1px]" />
                ))}
              </div>
            </div>
            <div className="w-10 h-24 bg-[#1e40af] rounded-t-sm p-1 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-amber-200/80 rounded-[1px]" />
                ))}
              </div>
            </div>
            <div className="w-12 h-32 bg-[#1e3a8a] rounded-t-sm p-1 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="w-2.5 h-2 bg-white/70 rounded-[1px]" />
                ))}
              </div>
            </div>
            <div className="w-9 h-26 bg-[#1e40af] rounded-t-sm p-1 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-amber-200/80 rounded-[1px]" />
                ))}
              </div>
            </div>
          </div>

          {/* Road */}
          <div className="absolute bottom-0 inset-x-0 h-10 bg-[#1e293b] border-t-2 border-[#334155] flex items-center justify-center">
            <div className="w-full border-t-2 border-dashed border-white/60" />
          </div>

          {/* Delivery Van Vector */}
          <svg
            viewBox="0 0 200 80"
            className="w-48 h-20 drop-shadow-xl relative z-10 translate-y-3"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Van Body */}
            <rect x="40" y="24" width="80" height="30" fill="#FFFFFF" rx="2" />
            <path d="M40 42 L120 42 L120 54 L40 54 Z" fill="#1C58CA" />
            <path d="M40 46 L70 24 L80 24 L50 46 Z" fill="#FD7D20" />

            {/* Cabin */}
            <path d="M120 30 L144 30 C150 30 155 35 158 42 L160 54 L120 54 Z" fill="#FD7D20" />
            <path d="M128 34 L144 34 C147 34 150 36 151 40 L153 44 L128 44 Z" fill="#103784" />

            {/* Wheels */}
            <circle cx="62" cy="54" r="6.5" fill="#0E2F6F" />
            <circle cx="62" cy="54" r="3" fill="#1C58CA" />
            <circle cx="140" cy="54" r="6.5" fill="#0E2F6F" />
            <circle cx="140" cy="54" r="3" fill="#1C58CA" />
          </svg>
        </div>
      );

    case "customs-brokerage":
      return (
        <div className="relative w-full h-44 bg-gradient-to-b from-[#93c5fd] to-[#dbeafe] overflow-hidden flex items-center justify-center">
          {/* Clearance Document & Globe Vector */}
          <svg
            viewBox="0 0 240 110"
            className="w-full h-full drop-shadow-lg relative z-10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Wireframe Globe on left */}
            <circle cx="50" cy="45" r="20" stroke="#1D4ED8" strokeWidth="2.5" fill="#DBEAFE" />
            <ellipse cx="50" cy="45" rx="10" ry="20" stroke="#1D4ED8" strokeWidth="2" fill="none" />
            <line x1="30" y1="45" x2="70" y2="45" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="34" y1="35" x2="66" y2="35" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="34" y1="55" x2="66" y2="55" stroke="#1D4ED8" strokeWidth="1.5" />

            {/* Document Card */}
            <rect x="85" y="16" width="90" height="80" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

            {/* Checklist items */}
            <rect x="95" y="28" width="40" height="4" rx="2" fill="#93C5FD" />
            <circle cx="145" cy="30" r="3" fill="#FD7D20" />

            <rect x="95" y="42" width="40" height="4" rx="2" fill="#93C5FD" />
            <circle cx="145" cy="44" r="3" fill="#FD7D20" />

            <rect x="95" y="56" width="30" height="4" rx="2" fill="#93C5FD" />
            <circle cx="145" cy="58" r="3" fill="#FD7D20" />

            {/* Airplane symbol */}
            <path
              d="M190 35 L205 38 L202 43 L194 40 L192 48 L196 50 L195 52 L189 50 L187 43 L182 45 L180 43 L186 39 Z"
              fill="#0E2F6F"
            />

            {/* APPROVED Stamp Box */}
            <g transform="rotate(-10 120 70)">
              <rect x="100" y="62" width="60" height="18" rx="4" fill="#FFFFFF" stroke="#FD7D20" strokeWidth="2" />
              <text
                x="107"
                y="74"
                fill="#FD7D20"
                fontSize="8"
                fontWeight="900"
                fontFamily="sans-serif"
                letterSpacing="0.6"
              >
                APPROVED
              </text>
            </g>
          </svg>
        </div>
      );

    default:
      return null;
  }
}
