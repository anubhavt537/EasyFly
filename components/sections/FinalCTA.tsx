import { Check } from "lucide-react";
import { QuoteForm } from "@/components/quote/QuoteForm";

export function FinalCTA() {
  return (
    <section id="quote-section" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[32px] bg-gradient-to-r from-[#ff9944] via-[#ff882b] to-[#ff781d] p-8 sm:p-12 lg:p-14 shadow-2xl overflow-hidden">
          {/* Top-Left Decorative Dot Matrix Grid */}
          <div className="absolute top-6 left-6 grid grid-cols-6 gap-2.5 opacity-25 pointer-events-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Column: Heading, Value Props & Truck Visual on Dashed Road */}
            <div className="lg:col-span-6 space-y-6 text-white">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.15] text-white">
                Ready to ship
                <br />
                smarter?
              </h2>

              <p className="text-white/95 text-base sm:text-lg leading-relaxed max-w-lg font-normal">
                Tell us what you’re moving. We’ll reply with a clear, all-in
                quote within one business hour.
              </p>

              {/* Checkmarks list with white circular badges and orange check icons */}
              <div className="space-y-3.5 pt-1">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Check className="w-3.5 h-3.5 text-[#ff781d] stroke-[3.5]" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-white">
                    No commitment, no hidden fees
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Check className="w-3.5 h-3.5 text-[#ff781d] stroke-[3.5]" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-white">
                    Dedicated account manager
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Check className="w-3.5 h-3.5 text-[#ff781d] stroke-[3.5]" />
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-white">
                    Real-time tracking on every shipment
                  </span>
                </div>
              </div>

              {/* Delivery Truck from Hero moving along Dashed Road Line */}
              <div className="pt-4">
                <div className="relative w-full max-w-md h-16 sm:h-18 overflow-hidden select-none">
                  {/* Animated Truck Carrier */}
                  <div className="animate-cta-truck">
                    <div className="relative w-36 sm:w-40">
                      {/* 1. Truck Facing Right (when moving 0% -> 100%) */}
                      <div className="cta-truck-view-right">
                        <svg
                          viewBox="0 0 180 62"
                          className="w-full h-auto drop-shadow-md"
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

                          {/* Branding text on trailer */}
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

                          {/* Cabin in Vibrant Orange */}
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

                      {/* 2. Truck Facing Left (when moving 100% -> 0%) */}
                      <div className="cta-truck-view-left absolute inset-0">
                        <svg
                          viewBox="0 0 180 62"
                          className="w-full h-auto drop-shadow-md"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {/* Cabin on Left */}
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

                          {/* Trailer Box Body */}
                          <rect x="57" y="10" width="118" height="42" fill="#FFFFFF" rx="4" />
                          <rect x="59" y="12" width="114" height="38" fill="#F8FAFC" />

                          {/* Lower Blue Banner Stripe */}
                          <rect x="57" y="34" width="118" height="18" fill="#1C58CA" rx="0" />

                          {/* Diagonal Orange Accent Stripe */}
                          <path d="M175 38 L145 10 L135 10 L165 38 Z" fill="#FD7D20" />

                          {/* Branding text on trailer (100% Non-Mirrored) */}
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
                  </div>

                  {/* Dashed Road Line placed exactly at bottom 0 */}
                  <div className="absolute bottom-0 left-0 right-0 border-b-2 border-dashed border-white/45" />
                </div>
              </div>
            </div>

            {/* Right Column: Quote Form Card */}
            <div className="lg:col-span-6">
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
