export function HeroTruckVisual() {
  return (
    <div className="relative w-36 sm:w-44 select-none">
      {/* 1. Truck Facing Right (Active when moving from Left to Right) */}
      <div className="truck-view-right">
        <svg
          viewBox="0 0 180 70"
          className="w-full h-auto drop-shadow-xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Trailer Box Body */}
          <rect x="5" y="10" width="118" height="42" fill="#FFFFFF" rx="4" />
          <rect x="7" y="12" width="114" height="38" fill="#F8FAFC" />

          {/* Lower Blue Banner Stripe */}
          <rect x="5" y="34" width="118" height="18" fill="#1C58CA" rx="0" />

          {/* Diagonal Orange Accent Stripe */}
          <path d="M5 38 L35 10 L45 10 L15 38 Z" fill="#FD7D20" />

          {/* Branding text on trailer (100% Left-to-Right Normal Text) */}
          <text
            x="18"
            y="27"
            fill="#0E2F6F"
            fontSize="11"
            fontWeight="900"
            fontFamily="sans-serif"
            letterSpacing="-0.3"
          >
            EasyFly
          </text>
          <text
            x="65"
            y="27"
            fill="#FD7D20"
            fontSize="7"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="0.5"
          >
            LOGISTICS
          </text>

          {/* Cabin (Front of truck on the Right in Vibrant Orange #FD7D20) */}
          <path
            d="M123 18 L152 18 C159 18 166 23 170 31 L174 40 L174 52 L123 52 Z"
            fill="#FD7D20"
          />

          {/* Windshield Window */}
          <path
            d="M133 22 L152 22 C156 22 160 25 162 29 L164 34 L133 34 Z"
            fill="#103784"
          />

          {/* Headlight & Bumper */}
          <rect x="170" y="42" width="4" height="6" fill="#FEF08A" rx="1" />
          <rect x="166" y="48" width="9" height="4" fill="#334155" rx="1" />

          {/* Wheels */}
          <circle cx="30" cy="52" r="9" fill="#0E2F6F" />
          <circle cx="30" cy="52" r="4" fill="#1C58CA" />

          <circle cx="52" cy="52" r="9" fill="#0E2F6F" />
          <circle cx="52" cy="52" r="4" fill="#1C58CA" />

          <circle cx="148" cy="52" r="9" fill="#0E2F6F" />
          <circle cx="148" cy="52" r="4" fill="#1C58CA" />
        </svg>
      </div>

      {/* 2. Truck Facing Left (Active when moving from Right to Left, Text is naturally 100% Left-to-Right) */}
      <div className="truck-view-left absolute inset-0">
        <svg
          viewBox="0 0 180 70"
          className="w-full h-auto drop-shadow-xl"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Cabin (Front of truck on the Left in Vibrant Orange #FD7D20) */}
          <path
            d="M57 18 L28 18 C21 18 14 23 10 31 L6 40 L6 52 L57 52 Z"
            fill="#FD7D20"
          />

          {/* Windshield Window */}
          <path
            d="M47 22 L28 22 C24 22 20 25 18 29 L16 34 L47 34 Z"
            fill="#103784"
          />

          {/* Headlight & Bumper */}
          <rect x="6" y="42" width="4" height="6" fill="#FEF08A" rx="1" />
          <rect x="5" y="48" width="9" height="4" fill="#334155" rx="1" />

          {/* Trailer Box Body (Positioned on the Right) */}
          <rect x="57" y="10" width="118" height="42" fill="#FFFFFF" rx="4" />
          <rect x="59" y="12" width="114" height="38" fill="#F8FAFC" />

          {/* Lower Blue Banner Stripe */}
          <rect x="57" y="34" width="118" height="18" fill="#1C58CA" rx="0" />

          {/* Diagonal Orange Accent Stripe */}
          <path d="M175 38 L145 10 L135 10 L165 38 Z" fill="#FD7D20" />

          {/* Branding text on trailer (100% Left-to-Right Normal Text) */}
          <text
            x="64"
            y="27"
            fill="#0E2F6F"
            fontSize="10.5"
            fontWeight="900"
            fontFamily="sans-serif"
            letterSpacing="-0.3"
          >
            EasyFly
          </text>
          <text
            x="104"
            y="27"
            fill="#FD7D20"
            fontSize="6.5"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="0.4"
          >
            LOGISTICS
          </text>

          {/* Wheels */}
          <circle cx="32" cy="52" r="9" fill="#0E2F6F" />
          <circle cx="32" cy="52" r="4" fill="#1C58CA" />

          <circle cx="128" cy="52" r="9" fill="#0E2F6F" />
          <circle cx="128" cy="52" r="4" fill="#1C58CA" />

          <circle cx="150" cy="52" r="9" fill="#0E2F6F" />
          <circle cx="150" cy="52" r="4" fill="#1C58CA" />
        </svg>
      </div>
    </div>
  );
}
