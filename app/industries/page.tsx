import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  ShoppingCart,
  Plus,
  Car,
  Snowflake,
  Cpu,
  Factory,
  Shirt,
  Wheat,
  Droplet,
  ShieldCheck,
  Check,
  ArrowRight,
  Plane,
  Ship,
  Truck,
  Train,
  Clock,
  Boxes,
  Thermometer,
  Shield,
  Phone,
  Flame,
  FileCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve | EasyFly Logistics",
  description:
    "Built for the way your industry moves. Every sector has its own rules, deadlines and risks. We tailor the route, the handling and the paperwork to match.",
};

const INDUSTRIES = [
  {
    number: "01",
    icon: ShoppingCart,
    iconColor: "blue",
    title: "E-commerce & Retail",
    description:
      "Fast fulfilment, easy returns and peak-season capacity that flexes with your sales.",
    tags: ["Fulfilment", "Returns"],
  },
  {
    number: "02",
    icon: Plus,
    iconColor: "orange",
    title: "Healthcare & Pharma",
    description:
      "GDP-compliant handling, temperature control and a chain of custody you can audit.",
    tags: ["GDP", "Temp-controlled"],
  },
  {
    number: "03",
    icon: Car,
    iconColor: "blue",
    title: "Automotive",
    description:
      "Just-in-time parts flow and inbound logistics that keep production lines running.",
    tags: ["JIT", "Parts"],
  },
  {
    number: "04",
    icon: Snowflake,
    iconColor: "orange",
    title: "Food & Cold Chain",
    description:
      "Reefer containers and monitored trucks that protect freshness end to end.",
    tags: ["Reefer", "HACCP"],
  },
  {
    number: "05",
    icon: Cpu,
    iconColor: "orange",
    title: "Technology",
    description:
      "Secure, static-safe transport for high-value hardware and sensitive components.",
    tags: ["High-value", "Secure"],
  },
  {
    number: "06",
    icon: Factory,
    iconColor: "blue",
    title: "Energy & Industrial",
    description:
      "Heavy-lift, project cargo and oversize moves, planned to the last bolt.",
    tags: ["Project cargo", "Heavy-lift"],
  },
  {
    number: "07",
    icon: Shirt,
    iconColor: "orange",
    title: "Fashion & Apparel",
    description:
      "Hanging garments, seasonal drops and speedy store replenishment.",
    tags: ["GOH", "Seasonal"],
  },
  {
    number: "08",
    icon: Wheat,
    iconColor: "blue",
    title: "Agriculture",
    description:
      "Bulk and perishable produce moved on schedule, from farm gate to port.",
    tags: ["Perishables", "Bulk"],
  },
];

const MODES = [
  {
    name: "Air Freight",
    icon: Plane,
    iconColor: "orange",
    speed: 5,
    cost: 5,
    bestFor: "Urgent, high-value, perishable",
    transit: "1–5 days",
  },
  {
    name: "Ocean Freight",
    icon: Ship,
    iconColor: "blue",
    speed: 1,
    cost: 1,
    bestFor: "Bulk, heavy, non-urgent",
    transit: "14–40 days",
  },
  {
    name: "Road Freight",
    icon: Truck,
    iconColor: "orange",
    speed: 3,
    cost: 2,
    bestFor: "Regional, door-to-door, flexible",
    transit: "1–7 days",
  },
  {
    name: "Rail Freight",
    icon: Train,
    iconColor: "blue",
    speed: 2,
    cost: 2,
    bestFor: "Long-haul, eco-conscious",
    transit: "5–18 days",
  },
];

export default function IndustriesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION (Compact 60% Height)                                     */}
        {/* ========================================================================= */}
        <section
          className="text-white pt-10 sm:pt-14 lg:pt-16 pb-6 sm:pb-8 lg:pb-10 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #072562 0%, #0d388e 35%, #134db8 65%, #185ecf 100%)",
          }}
        >
          {/* Semicircular subtle orange dome on bottom-left (small, 0.10 transparency) */}
          <div className="absolute -bottom-10 -left-6 sm:-left-8 w-[180px] sm:w-[220px] h-[180px] sm:h-[220px] rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />

          {/* 3 Upside Hill Wave Transition at Bottom (3rd Wave Shifted Slightly Left) */}
          <svg
            className="absolute -bottom-[2px] left-0 right-0 w-full h-18 sm:h-24 lg:h-28 pointer-events-none z-10"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 0 96 C 112 120, 170 32, 290 32 C 410 32, 490 88, 580 88 C 640 88, 680 32, 740 38 C 820 32, 880 114, 1020 114 C 1130 114, 1200 32, 1290 32 C 1360 32, 1410 48, 1440 54 L 1440 122 L 0 122 Z"
              fill="#FFFFFF"
            />
          </svg>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Heading & Narrative (Moved Upward Parallel to First Row of Icons) */}
              <div className="lg:col-span-7 space-y-3 text-left pt-1 sm:pt-2 lg:pt-1">
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#072460]/90 border border-white/20 text-[11px] font-extrabold tracking-wider mb-1 shadow-sm">
                  <Link
                    href="/"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    HOME
                  </Link>
                  <span className="text-[#ff7824]">/</span>
                  <span className="text-[#ff7824]">INDUSTRIES</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-[1.08]">
                  Built for the way your <br className="hidden sm:inline" />
                  industry moves
                </h1>

                <p className="text-xs sm:text-sm lg:text-base text-slate-200/95 leading-relaxed max-w-lg font-normal">
                  Every sector has its own rules, deadlines and risks. We tailor
                  the route, the handling and the paperwork to match.
                </p>
              </div>

              {/* Right Column: 3x3 Floating Scattered Squircle Cluster (Pushed Left, Middle Row Shifted Right) */}
              <div className="lg:col-span-5 flex items-center justify-center lg:justify-center relative lg:-translate-x-6">
                <div className="relative flex items-center justify-center select-none py-2">
                  {/* Two Outer Concentric Circle Lines radiating from behind Snowflake card area */}
                  <div className="absolute top-[48%] left-[25%] -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
                  <div className="absolute top-[48%] left-[25%] -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-white/[0.06] pointer-events-none" />

                  {/* Top-Right Dot Matrix Grid (15 columns x 6 rows = 90 dots with 0.10 opacity) */}
                  <div
                    className="absolute -top-4 -right-12 sm:-top-6 sm:-right-20 lg:-right-28 grid gap-2 sm:gap-2.5 opacity-10 pointer-events-none z-0"
                    style={{
                      gridTemplateColumns: "repeat(15, minmax(0, 1fr))",
                    }}
                  >
                    {Array.from({ length: 90 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-white"
                      />
                    ))}
                  </div>

                  {/* 3 Rows with Middle Row Shifted to the Right */}
                  <div className="flex flex-col gap-2.5 sm:gap-3.5 relative z-10 p-1">
                    {/* Row 1 */}
                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      {/* 1. White Squircle - Shopping Cart (Blue, Elevated Foreground) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-white text-[#1d64e8] flex items-center justify-center shadow-[0_15px_30px_rgba(7,36,98,0.35)] relative z-30 transform hover:scale-105 transition-transform">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-7 h-7 sm:w-8 sm:h-8 text-[#1d64e8]"
                          fill="currentColor"
                        >
                          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
                        </svg>
                      </div>

                      {/* 2. Orange Squircle - Plus / Medical Cross (White) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-[#ff7824] text-white flex items-center justify-center shadow-[0_12px_25px_rgba(255,120,36,0.35)] relative z-20 transform hover:scale-105 transition-transform">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-8 h-8 sm:w-9 sm:h-9 text-white"
                        >
                          <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z" />
                        </svg>
                      </div>

                      {/* 3. Blue Squircle - Car / Automotive (White) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-[#2268e6]/80 backdrop-blur-sm text-white flex items-center justify-center shadow-md relative z-10 transform hover:scale-105 transition-transform">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-8 h-8 sm:w-9 sm:h-9"
                          fill="none"
                        >
                          <path
                            d="M5 11l1.5-4.5c.3-.8 1-1.5 2-1.5h7c1 0 1.7.7 2 1.5L19 11v5c0 .6-.4 1-1 1h-1a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H5c-.6 0-1-.4-1-1v-5z"
                            fill="white"
                          />
                          <circle
                            cx="7.5"
                            cy="15.5"
                            r="2.5"
                            fill="#1d64e8"
                            stroke="white"
                            strokeWidth="2"
                          />
                          <circle
                            cx="16.5"
                            cy="15.5"
                            r="2.5"
                            fill="#1d64e8"
                            stroke="white"
                            strokeWidth="2"
                          />
                          <path
                            d="M7 10h10"
                            stroke="#1d64e8"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Row 2 (Shifted toward the Right) */}
                    <div className="flex items-center gap-2.5 sm:gap-3.5 translate-x-3.5 sm:translate-x-5">
                      {/* 4. Blue Squircle - Snowflake (White, Layered Underneath) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-[#2268e6]/80 backdrop-blur-sm text-white flex items-center justify-center shadow-md relative z-10 transform hover:scale-105 transition-transform">
                        <Snowflake className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.2]" />
                      </div>

                      {/* 5. White Squircle - CPU / Tech (Orange, Elevated Center Foreground) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-white text-[#ff7824] flex items-center justify-center shadow-[0_20px_40px_rgba(7,36,98,0.4)] relative z-30 scale-105 transform hover:scale-110 transition-transform">
                        <Cpu className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.4]" />
                      </div>

                      {/* 6. Blue Squircle - Factory / Industrial (White) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-[#1d64e8] text-white flex items-center justify-center shadow-lg relative z-20 transform hover:scale-105 transition-transform">
                        <svg
                          viewBox="0 0 24 24"
                          fill="white"
                          className="w-8 h-8 sm:w-9 sm:h-9 text-white"
                        >
                          <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                        </svg>
                      </div>
                    </div>

                    {/* Row 3 */}
                    <div className="flex items-center gap-2.5 sm:gap-3.5">
                      {/* 7. Orange Squircle - Shirt / Apparel (White) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-[#ff7824] text-white flex items-center justify-center shadow-[0_12px_25px_rgba(255,120,36,0.35)] relative z-20 transform hover:scale-105 transition-transform">
                        <svg
                          viewBox="0 0 24 24"
                          fill="white"
                          className="w-8 h-8 sm:w-9 sm:h-9 text-white"
                        >
                          <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                        </svg>
                      </div>

                      {/* 8. Blue Squircle - Wheat / Agriculture (White, Layered Underneath) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-[#2268e6]/80 backdrop-blur-sm text-white flex items-center justify-center shadow-md relative z-10 transform hover:scale-105 transition-transform">
                        <Wheat className="w-8 h-8 sm:w-9 sm:h-9 stroke-[2.2]" />
                      </div>

                      {/* 9. White Squircle - Droplet / Cold Liquid (Blue, Elevated Foreground) */}
                      <div className="w-[62px] h-[62px] sm:w-[78px] sm:h-[78px] rounded-[20px] sm:rounded-[24px] bg-white text-[#1d64e8] flex items-center justify-center shadow-[0_15px_30px_rgba(7,36,98,0.35)] relative z-30 -translate-y-0.5 sm:-translate-y-1 transform hover:scale-105 transition-transform">
                        <svg
                          viewBox="0 0 24 24"
                          fill="#1d64e8"
                          className="w-7 h-7 sm:w-8 sm:h-8"
                        >
                          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* 3 Small Orange Dots under the Orange Shirt squircle */}
                  <div className="absolute -bottom-3.5 left-[10px] sm:left-[14px] flex items-center gap-2 pointer-events-none z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7824]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7824]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7824]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. SPECIALISTS FOR EIGHT SECTORS (8 CARDS GRID)                          */}
        {/* ========================================================================= */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Eyebrow Pill (Soft peach background, no border, bold orange uppercase text) */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs sm:text-[12px] font-extrabold tracking-wider uppercase shadow-none">
              INDUSTRIES WE SERVE
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-5xl lg:text-[48px] font-black text-[#072460] tracking-tight leading-tight mt-4 mb-4">
              Specialists for eight sectors.
            </h2>

            {/* Subtitle formatted cleanly into exactly 2 lines */}
            <p className="text-base sm:text-lg lg:text-[20px] text-[#52647c] max-w-4xl mx-auto leading-relaxed mb-12 sm:mb-16 font-normal">
              Deep sector know-how means fewer surprises, fewer delays and cargo handled exactly
              <br className="hidden sm:inline" /> the way it should be.
            </p>

            {/* 8 Industry Cards (4 cols x 2 rows matching 1st reference image) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {INDUSTRIES.map((ind) => {
                const IconComponent = ind.icon;
                const isOrange = ind.iconColor === "orange";

                return (
                  <div
                    key={ind.number}
                    className="relative bg-white rounded-[28px] p-6 sm:p-7 border border-slate-100 shadow-[0_10px_35px_rgba(7,36,98,0.06)] hover:shadow-[0_20px_45px_rgba(7,36,98,0.12)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden group min-h-[340px]"
                  >
                    {/* Top Horizontal Background Color Band */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-[46%] pointer-events-none z-0 ${isOrange ? "bg-[#fff4eb]" : "bg-[#eff5fd]"
                        }`}
                    >
                      {/* 1 Circle in Top-Right + 1 Semicircle on Bottom-Left */}
                      {isOrange ? (
                        <>
                          <div className="absolute -top-6 -right-4 w-36 h-36 rounded-full bg-[#fde3cf]" />
                          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-[#fee9d8]" />
                        </>
                      ) : (
                        <>
                          <div className="absolute -top-6 -right-4 w-36 h-36 rounded-full bg-[#dbe8f8]" />
                          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-[#e3effc]" />
                        </>
                      )}
                    </div>

                    {/* Top-Right Large Watermark Number (Positioned over the 2 overlapping circles) */}
                    <span
                      className={`absolute top-4 right-5 text-4xl sm:text-[46px] font-black select-none pointer-events-none z-10 transition-colors ${isOrange ? "text-[#e2c4ac]/90 group-hover:text-[#d3b093]" : "text-[#9dbde5]/90 group-hover:text-[#88ade0]"
                        }`}
                    >
                      {ind.number}
                    </span>

                    {/* Top Content */}
                    <div className="relative z-10">
                      {/* Top-Left Squircle Icon Badge */}
                      <div
                        className={`w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-[18px] sm:rounded-[20px] flex items-center justify-center text-white mb-6 shadow-md ${isOrange ? "bg-[#ff7824]" : "bg-[#1963eb]"
                          }`}
                      >
                        <IconComponent className="w-7 h-7 stroke-[2.2]" />
                      </div>

                      {/* Card Title */}
                      <h3 className="text-lg sm:text-[20px] font-black text-[#072460] tracking-tight mb-2.5">
                        {ind.title}
                      </h3>

                      {/* Card Description */}
                      <p className="text-xs sm:text-[13px] text-[#52647c] leading-relaxed font-normal mb-5">
                        {ind.description}
                      </p>
                    </div>

                    {/* Bottom Content: Pill Tags & Explore Link */}
                    <div className="relative z-10 pt-2">
                      {/* Pill Tags (Soft Blue Rounded Pills) */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {ind.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-[#edf4fe] rounded-full text-[11px] font-bold text-[#2563eb]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Explore Link */}
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-black text-[#ff7824] hover:text-[#e06010] group-hover:gap-2 transition-all"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. FEATURED SOLUTION: COLD CHAIN, UNBROKEN                               */}
        {/* ========================================================================= */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Visual Reefer Truck & Temperature Monitor Card (Aligned Parallel with Right Column) */}
              <div className="lg:col-span-6 relative pb-8 pr-4 sm:pb-10 sm:pr-8">
                {/* Main Sky-Blue to White Linear Gradient Container */}
                <div
                  className="rounded-[36px] sm:rounded-[44px] p-8 sm:p-14 relative overflow-visible shadow-[0_15px_40px_rgba(7,36,98,0.12)] border border-slate-100/60"
                  style={{
                    background:
                      "linear-gradient(180deg, #bfe0fb 0%, #d8ecfc 55%, #ffffff 100%)",
                  }}
                >
                  {/* Bottom Lighter Ground Band */}
                  <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-[#dbeefa] rounded-b-[36px] sm:rounded-b-[44px] pointer-events-none" />

                  {/* Floating Snowflakes in Background */}
                  <Snowflake className="absolute top-6 right-20 sm:right-28 w-8 h-8 text-[#2563eb] stroke-[2.2] pointer-events-none select-none" />
                  <Snowflake className="absolute top-16 right-48 sm:right-56 w-4 h-4 text-[#3b82f6] stroke-[2.5] pointer-events-none select-none" />
                  <Snowflake className="absolute top-20 left-44 sm:left-52 w-4 h-4 text-[#3b82f6] stroke-[2.5] pointer-events-none select-none" />

                  {/* Floating Badge 1 (Top-Left): GDP certified audit-ready (Pushed down 30%) */}
                  <div className="absolute top-2 -left-3 sm:top-5 sm:-left-6 bg-white rounded-[22px] px-5 py-3.5 shadow-[0_20px_45px_rgba(7,36,98,0.18)] z-30 flex items-center gap-3.5 border border-slate-100/80 select-none">
                    <div className="w-10 h-10 rounded-full bg-[#1565e6] text-white flex items-center justify-center shadow-md">
                      <ShieldCheck className="w-6 h-6 text-white stroke-[2.4]" />
                    </div>
                    <div>
                      <span className="text-sm sm:text-[15px] font-black text-[#072460] leading-tight block">
                        GDP certified
                      </span>
                      <span className="text-xs text-[#5a6b82] font-medium leading-tight block mt-0.5">
                        audit-ready
                      </span>
                    </div>
                  </div>

                  {/* Floating Badge 2 (Top-Right): -18°C (Dark Navy Pill) */}
                  <div className="absolute top-6 right-6 sm:top-8 sm:right-12 bg-[#0c2356] text-white rounded-[16px] px-5 py-2.5 shadow-[0_12px_28px_rgba(12,35,86,0.35)] z-20 flex items-center justify-center select-none">
                    <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                      -18°C
                    </span>
                  </div>

                  {/* Center Visual: EasyFly Reefer Truck Graphic (Pushed down onto ground band) */}
                  <div className="pt-12 sm:pt-16 pb-1 flex items-center justify-center relative z-10 translate-y-2 sm:translate-y-3">
                    <div className="w-full max-w-[360px] select-none">
                      <svg
                        viewBox="0 0 240 100"
                        className="w-full h-auto drop-shadow-md overflow-visible"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <defs>
                          {/* Gradient from Blue to Whitish for Circle inside Truck */}
                          <linearGradient
                            id="skyCircleGrad"
                            x1="0%"
                            y1="100%"
                            x2="0%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.95" />
                            <stop offset="60%" stopColor="#93c5fd" stopOpacity="0.85" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.75" />
                          </linearGradient>
                        </defs>

                        {/* White Reefer Box Trailer */}
                        <rect
                          x="16"
                          y="14"
                          width="132"
                          height="52"
                          fill="#FFFFFF"
                          rx="5"
                          stroke="#e2e8f0"
                          strokeWidth="0.8"
                        />

                        {/* Diagonal Orange Division Stripe */}
                        <polygon
                          points="16,46 148,22 148,29 16,53"
                          fill="#ff7824"
                        />

                        {/* Blue Lower Trailer Section */}
                        <polygon
                          points="16,53 148,29 148,65 16,65"
                          fill="#1864e8"
                        />

                        {/* Clean Gradient Sky Circle inside Blue Trailer (Contained above chassis line) */}
                        <circle cx="124" cy="50" r="13" fill="url(#skyCircleGrad)" />

                        {/* Snowflake Squircle Badge on Trailer */}
                        <rect
                          x="125"
                          y="20"
                          width="18"
                          height="18"
                          rx="4"
                          fill="#dbeafe"
                        />
                        <g transform="translate(127, 22) scale(0.6)">
                          <path
                            d="M12 2v20M2 12h20M5 5l14 14M5 19L19 5"
                            stroke="#1864e8"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                        </g>

                        {/* EasyFly Logistics Brand Typography */}
                        <text
                          x="26"
                          y="30"
                          fill="#0c2356"
                          fontSize="13"
                          fontWeight="900"
                          fontFamily="sans-serif"
                          letterSpacing="-0.3"
                        >
                          EasyFly
                        </text>
                        <text
                          x="26"
                          y="37.5"
                          fill="#ff7824"
                          fontSize="6.2"
                          fontWeight="900"
                          fontFamily="sans-serif"
                          letterSpacing="0.8"
                        >
                          LOGISTICS
                        </text>

                        {/* Dark Navy Chassis Rail */}
                        <rect
                          x="16"
                          y="65"
                          width="186"
                          height="4.5"
                          fill="#0c2356"
                          rx="1.5"
                        />

                        {/* Vibrant Orange Cabin */}
                        <path
                          d="M148 27 L174 27 C181 27 188 32 193 39 L202 51 L202 66 L148 66 Z"
                          fill="#ff7824"
                        />

                        {/* Cabin Windshield Glass */}
                        <path
                          d="M156 31 L174 31 C178 31 181 33 184 38 L193 49 L156 49 Z"
                          fill="#c8e5fc"
                        />

                        {/* Circular Front Indicator Light */}
                        <circle cx="198" cy="57" r="3" fill="#fed7aa" />

                        {/* Tandem Rear Wheels */}
                        <circle cx="43" cy="69" r="10" fill="#0c2356" />
                        <circle cx="43" cy="69" r="5" fill="#82aef4" />

                        <circle cx="65" cy="69" r="10" fill="#0c2356" />
                        <circle cx="65" cy="69" r="5" fill="#82aef4" />

                        {/* Front Cabin Wheel */}
                        <circle cx="172" cy="69" r="10" fill="#0c2356" />
                        <circle cx="172" cy="69" r="5" fill="#82aef4" />
                      </svg>
                    </div>
                  </div>

                  {/* Floating Badge 3 (Bottom-Right): Container TR-118 -18.2°C (Pushed Down) */}
                  <div className="absolute -bottom-10 -right-3 sm:-bottom-14 sm:-right-6 bg-white rounded-[24px] p-5 sm:p-6 shadow-[0_25px_50px_rgba(7,36,98,0.2)] z-30 min-w-[240px] sm:min-w-[270px] border border-slate-100/80 select-none">
                    <div className="text-xs font-semibold text-[#5a6b82] mb-1.5">
                      Container TR-118
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-2xl sm:text-3xl font-black text-[#0c2356] tracking-tight">
                        -18.2°C
                      </span>

                      {/* Live Orange Temperature ECG Wave Line */}
                      <svg
                        viewBox="0 0 64 16"
                        className="w-16 h-4 overflow-visible"
                        fill="none"
                      >
                        <path
                          d="M 0 8 L 8 8 L 13 3 L 18 13 L 23 6 L 28 10 L 34 1 L 40 12 L 46 8 L 54 8 L 64 8"
                          stroke="#ff7824"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    {/* WITHIN RANGE Pill Tag */}
                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 bg-[#edf4fe] text-[#1d64e8] text-[10px] font-black tracking-wider uppercase rounded-full">
                        WITHIN RANGE
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Cold Chain Solution Details (Exact Match to Reference Image 1) */}
              <div className="lg:col-span-6 space-y-6 text-left">
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs sm:text-[12px] font-black tracking-wider uppercase">
                  FEATURED SOLUTION
                </div>

                {/* Two-Tone Heading (Navy + Orange) */}
                <h2 className="text-3xl sm:text-5xl lg:text-[48px] font-black tracking-tight leading-[1.08]">
                  <span className="text-[#072460] block">Cold chain,</span>
                  <span className="text-[#ff7824] block">unbroken.</span>
                </h2>

                <p className="text-base sm:text-lg text-[#52647c] leading-relaxed font-normal max-w-xl">
                  From vaccines to vine-ripened fruit, we monitor temperature
                  every minute and alert you before a problem becomes a loss.
                </p>

                {/* 4 Feature Checklist Items */}
                <div className="space-y-3.5 pt-1">
                  {[
                    "Reefer trucks, containers and cold rooms",
                    "Real-time temperature and door-open alerts",
                    "Automatic excursion reports for audits",
                    "Backup power and contingency routing",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3.5">
                      <div className="w-6 h-6 rounded-full bg-[#ff7824] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-[#072460]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action CTA Button (Gradient with soft orange glow shadow) */}
                <div className="pt-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#ff9438] to-[#ff7315] hover:from-[#ff8520] hover:to-[#e66108] text-white font-black rounded-full text-sm sm:text-base shadow-[0_12px_28px_rgba(255,120,36,0.38)] transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Explore cold chain</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. SAMPLE CASE STUDY (HELIX FOODS CUT SPOILAGE BY 38%)                   */}
        {/* ========================================================================= */}
        <section className="relative bg-[#071f4a] text-white pt-14 pb-16 sm:pt-20 sm:pb-24 overflow-hidden select-none">
          {/* Top 3 Balanced Equal Waves (Elevated Curvature Upward) */}
          <svg
            className="absolute top-0 left-0 right-0 w-full h-12 sm:h-16 lg:h-20 pointer-events-none z-10"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 0 0 L 1440 0 L 1440 50 C 1320 90, 1200 10, 1080 50 C 960 90, 840 10, 720 50 C 600 90, 480 10, 360 50 C 240 90, 120 10, 0 50 Z"
              fill="#FFFFFF"
            />
          </svg>

          {/* Semicircular Subtle Orange Dome on Bottom-Right (Smaller, 0.10 transparency) */}
          <div className="absolute -bottom-16 -right-10 sm:-bottom-20 sm:-right-14 w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Case Study Narrative */}
              <div className="lg:col-span-6 space-y-4 text-left relative">
                {/* Expanded Dot Matrix Grid (8 columns x 5 rows = 40 dots, soft transparent) */}
                <div className="absolute -top-4 -left-2 grid grid-cols-8 gap-2.5 opacity-15 pointer-events-none z-0">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                  ))}
                </div>

                {/* Eyebrow Pill */}
                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0b2b68] border border-white/15 text-[#ffa04d] text-[11px] font-extrabold tracking-wider uppercase mb-1 relative z-10">
                  SAMPLE CASE STUDY
                </div>

                {/* Heading (Navy White + Light Orange #ffa04d Spoilage) */}
                <h3 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-[1.1] mb-3 relative z-10">
                  How Helix Foods cut <br />
                  <span className="text-[#ffa04d]">spoilage by 38%</span>
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg font-normal mb-6 relative z-10">
                  By switching to monitored reefer lanes with EasyFly, a
                  regional food distributor cut losses and hit every delivery
                  window through peak season.
                </p>

                {/* Glowing Action Button */}
                <div className="pt-2 relative z-10">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#ff9438] to-[#ff7315] hover:from-[#ff8520] hover:to-[#e66108] text-white font-black rounded-full text-sm sm:text-base shadow-[0_12px_30px_rgba(255,120,36,0.45)] transition-all transform hover:-translate-y-0.5"
                  >
                    <span>Read the story</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </div>
              </div>

              {/* Right Column: 3 Tall Glass Stat Cards */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                {/* Stat 1: Spoilage */}
                <div className="bg-white/[0.06] backdrop-blur-md rounded-[24px] p-6 sm:p-7 border border-white/[0.12] text-center flex flex-col items-center justify-between min-h-[290px] shadow-xl hover:bg-white/[0.09] transition-all">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#ff7824] text-white flex items-center justify-center shadow-lg shadow-orange-500/30 mb-5">
                    <Snowflake className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                      -38%
                    </div>
                    <div className="text-xs sm:text-[13px] text-slate-300 font-medium mb-4">
                      Product spoilage
                    </div>
                  </div>
                  {/* Progress Indicator */}
                  <div className="w-20 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-[#ff7824] rounded-full" />
                  </div>
                </div>

                {/* Stat 2: On-time deliveries */}
                <div className="bg-white/[0.06] backdrop-blur-md rounded-[24px] p-6 sm:p-7 border border-white/[0.12] text-center flex flex-col items-center justify-between min-h-[290px] shadow-xl hover:bg-white/[0.09] transition-all">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#ff7824] text-white flex items-center justify-center shadow-lg shadow-orange-500/30 mb-5">
                    <Clock className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                      +24%
                    </div>
                    <div className="text-xs sm:text-[13px] text-slate-300 font-medium mb-4">
                      On-time deliveries
                    </div>
                  </div>
                  {/* Progress Indicator */}
                  <div className="w-20 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-3/5 h-full bg-[#ff7824] rounded-full" />
                  </div>
                </div>

                {/* Stat 3: Chilled cargo moved */}
                <div className="bg-white/[0.06] backdrop-blur-md rounded-[24px] p-6 sm:p-7 border border-white/[0.12] text-center flex flex-col items-center justify-between min-h-[290px] shadow-xl hover:bg-white/[0.09] transition-all">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#ff7824] text-white flex items-center justify-center shadow-lg shadow-orange-500/30 mb-5">
                    <svg viewBox="0 0 24 24" className="w-7 h-7 sm:w-8 sm:h-8 fill-current">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1">
                      1.6M kg
                    </div>
                    <div className="text-xs sm:text-[13px] text-slate-300 font-medium mb-4">
                      Chilled cargo moved
                    </div>
                  </div>
                  {/* Progress Indicator */}
                  <div className="w-20 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-4/5 h-full bg-[#ff7824] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. MODE COMPARISON TABLE ("Which mode fits your cargo?")                  */}
        {/* ========================================================================= */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs sm:text-[12px] font-black tracking-wider uppercase mt-4 sm:mt-8 mb-0">
              CHOOSE YOUR MODE
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[48px] font-black text-[#072460] tracking-tight leading-tight mt-1 mb-3">
              Which mode fits your cargo?
            </h2>

            <p className="text-base sm:text-lg text-[#52647c] max-w-2xl mx-auto mb-10 sm:mb-14 font-normal">
              A quick guide to the trade-offs. We’ll recommend the right mix, or
              blend several.
            </p>

            {/* Comparison Table Container */}
            <div className="bg-white rounded-[26px] shadow-[0_15px_40px_rgba(7,36,98,0.08)] border border-slate-100 overflow-hidden text-left">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse">
                  <thead>
                    <tr
                      className="text-white text-[12px] font-black uppercase tracking-wider"
                      style={{
                        background:
                          "linear-gradient(90deg, #0a2559 0%, #1e62e6 100%)",
                      }}
                    >
                      <th className="py-4 sm:py-5 px-6 sm:px-8 text-left">MODE</th>
                      <th className="py-4 sm:py-5 px-6 sm:px-8 text-left">SPEED</th>
                      <th className="py-4 sm:py-5 px-6 sm:px-8 text-left">COST</th>
                      <th className="py-4 sm:py-5 px-6 sm:px-8 text-left">BEST FOR</th>
                      <th className="py-4 sm:py-5 px-6 sm:px-8 text-left">TRANSIT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/80 text-xs sm:text-sm font-bold text-[#072460]">
                    {MODES.map((m, idx) => {
                      const IconComponent = m.icon;
                      const isOrange = m.iconColor === "orange";

                      return (
                        <tr
                          key={m.name}
                          className={`transition-colors ${idx % 2 === 1 ? "bg-[#f2f7ff]" : "bg-white"
                            } hover:bg-[#e8f1fd]`}
                        >
                          {/* Mode Name with Squircle Icon */}
                          <td className="py-4 sm:py-5 px-6 sm:px-8">
                            <div className="flex items-center gap-3.5">
                              <div
                                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] flex items-center justify-center text-white shrink-0 shadow-sm ${isOrange ? "bg-[#ff7824]" : "bg-[#1d64e8]"
                                  }`}
                              >
                                <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                              </div>
                              <span className="font-black text-sm sm:text-base text-[#072460]">
                                {m.name}
                              </span>
                            </div>
                          </td>

                          {/* Speed Rating Dots (Orange) */}
                          <td className="py-4 sm:py-5 px-6 sm:px-8">
                            <div className="flex items-center gap-2">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <span
                                  key={dot}
                                  className={`w-2.5 h-2.5 rounded-full ${dot <= m.speed
                                    ? "bg-[#ff7824]"
                                    : "bg-[#e2ebf6]"
                                    }`}
                                />
                              ))}
                            </div>
                          </td>

                          {/* Cost Rating Dots (Blue) */}
                          <td className="py-4 sm:py-5 px-6 sm:px-8">
                            <div className="flex items-center gap-2">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <span
                                  key={dot}
                                  className={`w-2.5 h-2.5 rounded-full ${dot <= m.cost
                                    ? "bg-[#1e62e6]"
                                    : "bg-[#e2ebf6]"
                                    }`}
                                />
                              ))}
                            </div>
                          </td>

                          {/* Best For */}
                          <td className="py-4 sm:py-5 px-6 sm:px-8 text-[#52647c] font-normal text-xs sm:text-sm">
                            {m.bestFor}
                          </td>

                          {/* Transit Time */}
                          <td className="py-4 sm:py-5 px-6 sm:px-8 font-black text-[#072460] text-xs sm:text-sm">
                            {m.transit}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table Legend */}
            <div className="flex flex-wrap items-center justify-center gap-8 mt-6 text-xs sm:text-[13px] font-semibold text-[#52647c]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff7824]" />
                <span>Speed: more dots = faster</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e62e6]" />
                <span>Cost: more dots = more economical</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 6. CALL TO ACTION (CTA) BANNER                                           */}
        {/* ========================================================================= */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="rounded-[36px] pt-7 sm:pt-8 lg:pt-9 pb-0 px-8 sm:px-12 lg:px-14 text-white shadow-2xl relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(to right, #FF9D4A 0%, #FF7D1E 100%)",
              }}
            >
              {/* Top-Left Subtle Semi-Circle */}
              <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-white/[0.08] pointer-events-none z-0" />

              {/* Top-Right Dot Matrix Grid */}
              <div className="absolute top-4 sm:top-6 right-10 sm:right-20 pointer-events-none z-0">
                <svg
                  width="150"
                  height="52"
                  viewBox="0 0 150 52"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {[0, 1, 2, 3].map((row) =>
                    [0, 1, 2, 3, 4, 5, 6, 7].map((col) => (
                      <circle
                        key={`${row}-${col}`}
                        cx={col * 20 + 5}
                        cy={row * 14 + 5}
                        r="2.5"
                        fill="white"
                        fillOpacity="0.25"
                      />
                    ))
                  )}
                </svg>
              </div>

              {/* Bottom-Right Subtle Semi-Circle */}
              <div className="absolute -bottom-36 -right-6 w-80 h-80 rounded-full bg-white/[0.08] pointer-events-none z-0" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-10 pb-7 sm:pb-8 lg:pb-9">
                {/* Left Text & Actions */}
                <div className="lg:col-span-7 space-y-3.5 pb-2 lg:pb-0 text-left">
                  <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-white tracking-tight leading-tight">
                    Which mode fits? Ask an expert.
                  </h2>
                  <p className="text-xs sm:text-sm text-white/95 max-w-md leading-relaxed font-normal">
                    Tell us about your cargo and we’ll recommend the fastest,
                    safest or most economical route.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href="/contact"
                      className="px-7 py-3 bg-white text-[#0a2557] hover:bg-orange-50 font-black rounded-full text-xs sm:text-sm flex items-center gap-2 shadow-xl transition-all"
                    >
                      <span>Get a Free Quote</span>
                      <ArrowRight className="w-4 h-4 text-[#ff7824]" />
                    </Link>

                    <a
                      href="tel:+18005550142"
                      className="px-6 py-3 border-2 border-white hover:bg-white/10 text-white font-bold rounded-full text-xs sm:text-sm flex items-center gap-2 transition-all"
                    >
                      <span>Call +1 (800) 555-0142</span>
                    </a>
                  </div>
                </div>

                {/* Right Truck Illustration & Dotted Road Line */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end translate-y-3 sm:translate-y-4 lg:translate-y-5 -mb-3 sm:-mb-4 lg:-mb-5">
                  <div className="w-64 sm:w-80 select-none relative">
                    <svg
                      viewBox="0 0 220 85"
                      className="w-full h-auto drop-shadow-xl overflow-visible"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Trailer Box Body */}
                      <rect
                        x="15"
                        y="8"
                        width="120"
                        height="50"
                        fill="#FFFFFF"
                        rx="4"
                      />

                      {/* Diagonal Orange Stripe */}
                      <polygon
                        points="15,40 135,18 135,25 15,47"
                        fill="#ff7824"
                      />

                      {/* Blue Lower Container Section */}
                      <polygon
                        points="15,47 135,25 135,58 15,58"
                        fill="#1d64e8"
                      />

                      {/* Blue Circular Highlight Overlay on Blue Area */}
                      <circle cx="102" cy="50" r="16" fill="#5093f8" />

                      {/* Branding Text */}
                      <text
                        x="25"
                        y="26"
                        fill="#0c2657"
                        fontSize="13"
                        fontWeight="900"
                        fontFamily="sans-serif"
                        letterSpacing="-0.3"
                      >
                        EasyFly
                      </text>
                      <text
                        x="25"
                        y="34"
                        fill="#ff7824"
                        fontSize="6"
                        fontWeight="800"
                        fontFamily="sans-serif"
                        letterSpacing="0.8"
                      >
                        LOGISTICS
                      </text>

                      {/* Chassis Bar */}
                      <rect
                        x="15"
                        y="57"
                        width="168"
                        height="4.5"
                        fill="#0c2657"
                        rx="1"
                      />

                      {/* Orange Cab */}
                      <path
                        d="M135 24 L160 24 C166 24 172 28 176 35 L184 45 L184 58 L135 58 Z"
                        fill="#ff7824"
                      />

                      {/* Windshield Window */}
                      <path
                        d="M143 27 L160 27 C163 27 166 29 168 33 L176 43 L143 43 Z"
                        fill="#bae6fd"
                      />
                      <line
                        x1="154"
                        y1="27"
                        x2="149"
                        y2="43"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        opacity="0.6"
                      />

                      {/* Round Yellow Headlight */}
                      <circle cx="180" cy="50" r="2.5" fill="#facc15" />

                      {/* Wheels */}
                      <circle cx="40" cy="62" r="9" fill="#0c2657" />
                      <circle cx="40" cy="62" r="5" fill="#93c5fd" />
                      <circle cx="40" cy="62" r="2" fill="#0c2657" />

                      <circle cx="60" cy="62" r="9" fill="#0c2657" />
                      <circle cx="60" cy="62" r="5" fill="#93c5fd" />
                      <circle cx="60" cy="62" r="2" fill="#0c2657" />

                      <circle cx="157" cy="62" r="9" fill="#0c2657" />
                      <circle cx="157" cy="62" r="5" fill="#93c5fd" />
                      <circle cx="157" cy="62" r="2" fill="#0c2657" />

                      {/* Dashed Road Line */}
                      <line
                        x1="-40"
                        y1="73"
                        x2="250"
                        y2="73"
                        stroke="white"
                        strokeWidth="3.5"
                        strokeDasharray="10 7"
                        strokeLinecap="round"
                        opacity="0.85"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
