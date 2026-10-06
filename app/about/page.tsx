import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  MapPin,
  Users,
  Target,
  Shield,
  ShieldCheck,
  Search,
  Zap,
  Heart,
  Award,
  Check,
  Leaf,
  ArrowRight,
  Phone,
  Mail,
  Globe,
  Truck,
  Plane,
  Boxes,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | EasyFly Logistics",
  description:
    "The people behind your on-time delivery. A global freight partner built on clear pricing, honest timelines and a real person on the other end of the phone.",
};

const MILESTONES = [
  {
    year: "2012",
    icon: Truck,
    title: "Founded in Chicago",
    description: "One box truck, two founders and a very loud phone.",
  },
  {
    year: "2015",
    icon: Plane,
    title: "First air freight lane",
    description: "Launched Chicago to London and won our first enterprise client.",
  },
  {
    year: "2018",
    icon: Boxes,
    title: "Ocean & warehousing",
    description: "Opened three fulfilment hubs and weekly ocean sailings.",
  },
  {
    year: "2021",
    icon: MapPin,
    title: "Live tracking platform",
    description: "Real-time visibility on every shipment, on any device.",
  },
  {
    year: "2024",
    icon: Globe,
    title: "120 countries",
    description: "A global network with local teams at every major gateway.",
  },
];

const LEADERSHIP_TEAM = [
  {
    name: "Elena Marsh",
    role: "CEO & Co-founder",
    avatarBg: "bg-[#dbeafe]",
    gender: "female1",
  },
  {
    name: "David Okafor",
    role: "Chief Operating Officer",
    avatarBg: "bg-[#e0e7ff]",
    gender: "male1",
  },
  {
    name: "Priya Nair",
    role: "Chief Technology Officer",
    avatarBg: "bg-[#fed7aa]",
    gender: "female2",
  },
  {
    name: "Tom Bellini",
    role: "Head of Global Operations",
    avatarBg: "bg-[#e0f2fe]",
    gender: "male2",
  },
];

const CERTIFICATIONS = [
  {
    title: "ISO 9001",
    subtitle: "Quality management",
    color: "orange",
  },
  {
    title: "ISO 14001",
    subtitle: "Environmental standard",
    color: "blue",
  },
  {
    title: "IATA Accredited",
    subtitle: "Air cargo agent",
    color: "orange",
  },
  {
    title: "C-TPAT Certified",
    subtitle: "Secure supply chain",
    color: "blue",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="bg-gradient-to-r from-[#072460] via-[#0f449e] to-[#1660d2] text-white pt-6 sm:pt-8 pb-0 relative overflow-hidden">
          {/* Semicircular subtle orange dome overlay behind bottom-left narrative text */}
          <div className="absolute -bottom-10 -left-6 sm:-left-8 w-[180px] sm:w-[220px] h-[180px] sm:h-[220px] rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />
          <div className="absolute -top-24 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />


          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* Left Column: Heading & Narrative */}
              <div className="lg:col-span-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/25 backdrop-blur-sm border border-white/10 text-xs font-bold tracking-wider mb-1 shadow-sm">
                  <Link href="/" className="text-white/80 hover:text-white transition-colors">
                    HOME
                  </Link>
                  <span className="text-[#ff7824]">/</span>
                  <span className="text-[#ff7824]">ABOUT US</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-black text-white tracking-tight leading-[1.12]">
                  The people behind your <br className="hidden sm:inline" />
                  on-time delivery
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-xl font-normal">
                  A global freight partner built on clear pricing, honest timelines
                  and a real person on the other end of the phone.
                </p>
              </div>

              {/* Right Column: Visual 5-Avatar Ring Cluster with Airplane & Badges */}
              <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
                <div className="relative w-[340px] sm:w-[410px] h-[340px] sm:h-[370px] flex items-center justify-center select-none z-20">
                  {/* Outer Semi-Circle / Circle Line Rings (Unfilled) */}
                  <div className="absolute w-[430px] sm:w-[490px] h-[430px] sm:h-[490px] rounded-full border border-white/20 pointer-events-none" />
                  <div className="absolute w-[320px] sm:w-[360px] h-[320px] sm:h-[360px] rounded-full border border-white/25 pointer-events-none" />

                  {/* 2 Inner Circles with Light Color #2a65d7 */}
                  <div className="absolute w-[240px] sm:w-[270px] h-[240px] sm:h-[270px] rounded-full bg-[#2a65d7]/40 pointer-events-none z-10" />
                  <div className="absolute w-[160px] sm:w-[180px] h-[160px] sm:h-[180px] rounded-full bg-[#2a65d7] pointer-events-none z-10 shadow-sm" />

                  {/* Top-Right Dot Grid Matrix (9 cols x 5 rows = 45 dots) */}
                  <div className="absolute top-0 right-2 sm:right-6 grid grid-cols-9 gap-3 sm:gap-3.5 opacity-35 pointer-events-none z-0">
                    {Array.from({ length: 45 }).map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                    ))}
                  </div>

                  {/* Flight Trail Arc leading to takeoff plane */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-15">
                    <path
                      d="M 160 140 C 200 65, 260 25, 335 22"
                      fill="none"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  {/* EasyFly Cargo Airplane in Upward Takeoff Direction */}
                  <div className="absolute -top-7 sm:-top-9 right-1 sm:right-4 z-30 transform -rotate-[16deg] drop-shadow-xl scale-95 sm:scale-100 pointer-events-none">
                    <svg
                      viewBox="0 0 180 75"
                      className="w-36 sm:w-44 h-auto"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* White Upper Fuselage */}
                      <path
                        d="M 15 38 C 15 38, 32 22, 90 20 C 148 18, 170 27, 170 38 C 170 40, 148 41, 90 40 C 32 39, 15 38, 15 38 Z"
                        fill="#FFFFFF"
                      />
                      {/* Orange Lower Fuselage Stripe */}
                      <path
                        d="M 15 38 C 15 38, 32 40, 90 40 C 148 41, 170 38, 170 38 C 170 46, 148 51, 90 48 C 32 46, 15 38, 15 38 Z"
                        fill="#FF7824"
                      />
                      {/* Dark Blue Engine */}
                      <path
                        d="M 75 44 C 85 45, 110 46, 120 44 C 115 48, 85 48, 75 44 Z"
                        fill="#0B1E46"
                      />
                      {/* Cockpit Window */}
                      <path d="M 158 29 L 165 33 L 158 35 Z" fill="#0B1E46" />
                      {/* Cabin Windows */}
                      <circle cx="146" cy="31" r="1.6" fill="#0B1E46" />
                      <circle cx="140" cy="31" r="1.6" fill="#0B1E46" />
                      <circle cx="134" cy="31" r="1.6" fill="#0B1E46" />
                      <circle cx="128" cy="31" r="1.6" fill="#0B1E46" />
                      <circle cx="122" cy="31" r="1.6" fill="#0B1E46" />
                      <circle cx="116" cy="31" r="1.6" fill="#0B1E46" />
                      {/* Branding Text */}
                      <text
                        x="64"
                        y="33"
                        fill="#0B1E46"
                        fontSize="8"
                        fontWeight="900"
                        fontFamily="sans-serif"
                        letterSpacing="-0.2px"
                      >
                        EasyFly Cargo
                      </text>
                      {/* Main Wings */}
                      <path d="M 82 37 L 120 62 L 108 64 L 74 41 Z" fill="#FF7824" />
                      <path d="M 82 37 L 114 13 L 122 14 L 90 35 Z" fill="#E1EAFA" />
                      <path d="M 88 41 L 102 50 L 96 51 L 84 43 Z" fill="#1C58CA" />
                      {/* Tail Fin */}
                      <path d="M 28 36 L 12 10 L 26 10 L 40 35 Z" fill="#FF7824" />
                      <path d="M 22 36 L 14 26 L 20 26 L 30 36 Z" fill="#FF7824" opacity="0.9" />
                    </svg>
                  </div>

                  {/* Top-Left Floating Badge: Est. 2012 Chicago, USA (Pushed Downward) */}
                  <div className="absolute top-10 sm:top-12 left-0 sm:left-1 z-40 bg-white rounded-2xl py-2 px-3.5 sm:px-4 shadow-xl border border-white flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#ff7824] flex items-center justify-center text-white shrink-0 shadow-sm">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs sm:text-sm font-black text-slate-900 leading-tight">
                        Est. 2012
                      </span>
                      <span className="block text-[10px] sm:text-[11px] text-slate-500 font-medium leading-tight">
                        Chicago, USA
                      </span>
                    </div>
                  </div>

                  {/* Bottom-Right Floating Badge: 1,200+ team members (Guaranteed 100% visible, elevated wave nearby) */}
                  <div className="absolute bottom-2 sm:bottom-3 right-0 sm:right-2 z-40 bg-white rounded-2xl py-2 px-3.5 sm:px-4 shadow-2xl border border-white flex items-center gap-2.5 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1d5ac9] flex items-center justify-center text-white shrink-0 shadow-sm">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs sm:text-sm font-black text-slate-900 leading-tight">
                        1,200+
                      </span>
                      <span className="block text-[10px] sm:text-[11px] text-slate-500 font-medium leading-tight">
                        team members
                      </span>
                    </div>
                  </div>

                  {/* 5-Avatar Ring Cluster (Integrated High-Quality SVG) */}
                  <div className="w-full h-full relative z-20 flex items-center justify-center">
                    <svg
                      viewBox="0 0 400 360"
                      className="w-full h-full drop-shadow-2xl"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        {/* Clip paths for each circular avatar */}
                        <clipPath id="clip-avatar-top">
                          <circle cx="200" cy="100" r="44" />
                        </clipPath>
                        <clipPath id="clip-avatar-top-left">
                          <circle cx="128" cy="155" r="44" />
                        </clipPath>
                        <clipPath id="clip-avatar-top-right">
                          <circle cx="272" cy="155" r="44" />
                        </clipPath>
                        <clipPath id="clip-avatar-bottom-left">
                          <circle cx="155" cy="255" r="44" />
                        </clipPath>
                        <clipPath id="clip-avatar-bottom-right">
                          <circle cx="245" cy="255" r="44" />
                        </clipPath>
                      </defs>

                      {/* 1. TOP AVATAR (Dark Skin, Black Hair, Orange Headset, White Shirt) */}
                      <g>
                        <circle cx="200" cy="100" r="44" fill="#dce8fa" stroke="#ffffff" strokeWidth="3.5" />
                        <g clipPath="url(#clip-avatar-top)">
                          {/* Face & Head */}
                          <circle cx="200" cy="94" r="18" fill="#8c5332" />
                          {/* Eyes & Smile */}
                          <circle cx="194" cy="93" r="2" fill="#2d1b10" />
                          <circle cx="206" cy="93" r="2" fill="#2d1b10" />
                          <path d="M 194 100 Q 200 106 206 100" stroke="#2d1b10" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Headset Band & Mic */}
                          <path d="M 182 92 C 182 76 218 76 218 92" stroke="#ff7824" strokeWidth="3" fill="none" />
                          <circle cx="182" cy="92" r="3.5" fill="#1e293b" />
                          <circle cx="218" cy="92" r="3.5" fill="#1e293b" />
                          <path d="M 218 92 Q 218 103 207 103" stroke="#1e293b" strokeWidth="2.5" fill="none" />
                          <circle cx="206" cy="103" r="2.5" fill="#ff7824" />
                          {/* White Shirt */}
                          <path d="M 165 145 C 165 120 180 116 200 116 C 220 116 235 120 235 145 Z" fill="#ffffff" />
                        </g>
                      </g>

                      {/* 2. TOP-LEFT AVATAR (Fair Skin, Brown Hair, Orange Shirt) */}
                      <g>
                        <circle cx="128" cy="155" r="44" fill="#dce8fa" stroke="#ffffff" strokeWidth="3.5" />
                        <g clipPath="url(#clip-avatar-top-left)">
                          {/* Hair */}
                          <path d="M 110 144 C 110 126 146 126 146 144 Z" fill="#4a2e18" />
                          {/* Face */}
                          <circle cx="128" cy="148" r="18" fill="#fcd5b5" />
                          {/* Eyes & Smile */}
                          <circle cx="122" cy="146" r="2" fill="#1e293b" />
                          <circle cx="134" cy="146" r="2" fill="#1e293b" />
                          <path d="M 122 154 Q 128 160 134 154" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Vibrant Orange Shirt */}
                          <path d="M 94 200 C 94 175 108 170 128 170 C 148 170 162 175 162 200 Z" fill="#ff7824" />
                        </g>
                      </g>

                      {/* 3. TOP-RIGHT AVATAR (Fair Skin, Long Brown Hair, Royal Blue Shirt) */}
                      <g>
                        <circle cx="272" cy="155" r="44" fill="#dce8fa" stroke="#ffffff" strokeWidth="3.5" />
                        <g clipPath="url(#clip-avatar-top-right)">
                          {/* Long Hair draping */}
                          <path d="M 252 155 C 252 125 292 125 292 155 L 288 185 C 285 170 282 150 272 150 C 262 150 259 170 256 185 Z" fill="#5a3825" />
                          {/* Face */}
                          <circle cx="272" cy="148" r="18" fill="#fcd5b5" />
                          {/* Eyes & Smile */}
                          <circle cx="266" cy="146" r="2" fill="#1e293b" />
                          <circle cx="278" cy="146" r="2" fill="#1e293b" />
                          <path d="M 266 154 Q 272 160 278 154" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Royal Blue Shirt */}
                          <path d="M 238 200 C 238 175 252 170 272 170 C 292 170 306 175 306 200 Z" fill="#2563eb" />
                        </g>
                      </g>

                      {/* 4. BOTTOM-LEFT AVATAR (Dark Skin, Black Hair, White Shirt) */}
                      <g>
                        <circle cx="155" cy="255" r="44" fill="#dce8fa" stroke="#ffffff" strokeWidth="3.5" />
                        <g clipPath="url(#clip-avatar-bottom-left)">
                          {/* Hair */}
                          <path d="M 137 244 C 137 226 173 226 173 244 Z" fill="#0f172a" />
                          {/* Face */}
                          <circle cx="155" cy="248" r="18" fill="#5c3818" />
                          {/* Eyes & Smile */}
                          <circle cx="149" cy="246" r="2" fill="#ffffff" />
                          <circle cx="161" cy="246" r="2" fill="#ffffff" />
                          <path d="M 149 254 Q 155 260 161 254" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Clean White Shirt */}
                          <path d="M 120 300 C 120 275 135 270 155 270 C 175 270 190 275 190 300 Z" fill="#ffffff" />
                        </g>
                      </g>

                      {/* 5. BOTTOM-RIGHT AVATAR (Fair Skin, Headset, Orange/Coral Shirt) */}
                      <g>
                        <circle cx="245" cy="255" r="44" fill="#dce8fa" stroke="#ffffff" strokeWidth="3.5" />
                        <g clipPath="url(#clip-avatar-bottom-right)">
                          {/* Hair */}
                          <path d="M 227 244 C 227 226 263 226 263 244 Z" fill="#92400e" />
                          {/* Face */}
                          <circle cx="245" cy="248" r="18" fill="#fcd5b5" />
                          {/* Eyes & Smile */}
                          <circle cx="239" cy="246" r="2" fill="#1e293b" />
                          <circle cx="251" cy="246" r="2" fill="#1e293b" />
                          <path d="M 239 254 Q 245 260 251 254" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
                          {/* Headset Band & Mic */}
                          <path d="M 227 243 C 227 228 263 228 263 243" stroke="#ff7824" strokeWidth="3" fill="none" />
                          <circle cx="227" cy="243" r="3.5" fill="#1e293b" />
                          <circle cx="263" cy="243" r="3.5" fill="#1e293b" />
                          <path d="M 263 243 Q 263 254 252 254" stroke="#1e293b" strokeWidth="2.5" fill="none" />
                          <circle cx="251" cy="254" r="2.5" fill="#ff7824" />
                          {/* Coral/Orange Shirt */}
                          <path d="M 210 300 C 210 275 225 270 245 270 C 265 270 280 275 280 300 Z" fill="#ff9248" />
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Wave Transition from Hero into Our Story (Symmetrical Undulating Waves) */}
          <div className="w-full overflow-hidden leading-none bg-transparent -mb-1 relative z-10 pointer-events-none -mt-4 sm:-mt-6 md:-mt-8">
            <svg
              viewBox="0 0 1440 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-14 sm:h-20 md:h-24 block"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 45 C 70 18, 170 18, 240 45 C 310 72, 410 72, 480 45 C 550 18, 650 18, 720 45 C 790 72, 890 72, 960 45 C 1030 18, 1130 18, 1200 45 C 1270 72, 1370 72, 1440 45 L 1440 100 L 0 100 Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        {/* 2. OUR STORY SECTION */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Vector Visual: Cargo Ship & Warehouse AGV System (Exact 100% Match of Reference Image) */}
              <div className="lg:col-span-6 relative pb-8 pr-2 sm:pr-6">
                {/* Main Sky & Ocean Cargo Ship Card */}
                <div className="relative rounded-[28px] overflow-hidden shadow-lg h-[310px] sm:h-[350px] w-full border border-blue-100">
                  <svg
                    viewBox="0 0 540 380"
                    className="w-full h-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    {/* Sky Background */}
                    <rect width="540" height="380" fill="#6ba2f7" />

                    {/* Fluffy Cloud Top-Left */}
                    <g opacity="0.85">
                      <circle cx="120" cy="140" r="30" fill="#ffffff" />
                      <circle cx="150" cy="130" r="35" fill="#ffffff" />
                      <circle cx="180" cy="140" r="28" fill="#ffffff" />
                      <rect x="100" y="140" width="100" height="28" fill="#ffffff" rx="14" />
                    </g>

                    {/* Fluffy Cloud Top-Right */}
                    <g opacity="0.95">
                      <circle cx="350" cy="70" r="36" fill="#ffffff" />
                      <circle cx="390" cy="52" r="44" fill="#ffffff" />
                      <circle cx="430" cy="70" r="36" fill="#ffffff" />
                      <rect x="330" y="70" width="120" height="40" fill="#ffffff" rx="20" />
                    </g>

                    {/* Vibrant Orange Sun (Moved Upward) */}
                    <circle cx="160" cy="70" r="46" fill="#f97316" />

                    {/* Ocean Horizon Deep Blue */}
                    <rect x="0" y="175" width="540" height="205" fill="#1d4ed8" />

                    {/* Ocean Waves Layers with undulating caps */}
                    <path
                      d="M 0 218 C 60 210, 120 226, 180 218 C 240 210, 300 226, 360 218 C 420 210, 480 226, 540 218 L 540 380 L 0 380 Z"
                      fill="#2563eb"
                    />
                    <path
                      d="M 0 218 C 60 210, 120 226, 180 218 C 240 210, 300 226, 360 218 C 420 210, 480 226, 540 218"
                      stroke="#93c5fd"
                      strokeWidth="3.5"
                      fill="none"
                    />

                    <path
                      d="M 0 258 C 60 250, 120 266, 180 258 C 240 250, 300 266, 360 258 C 420 250, 480 266, 540 258 L 540 380 L 0 380 Z"
                      fill="#1e40af"
                    />
                    <path
                      d="M 0 258 C 60 250, 120 266, 180 258 C 240 250, 300 266, 360 258 C 420 250, 480 266, 540 258"
                      stroke="#60a5fa"
                      strokeWidth="3.5"
                      fill="none"
                    />

                    {/* Cargo Ship */}
                    <g transform="translate(45, 120)">
                      {/* Row 1 (Top Orange): 4 containers */}
                      <g transform="translate(68, 15)">
                        {[0, 1, 2, 3].map((i) => (
                          <g key={i} transform={`translate(${i * 30}, 0)`}>
                            <rect x="0" y="0" width="28" height="18" fill="#f97316" rx="1" />
                            <line x1="7" y1="2" x2="7" y2="16" stroke="#ea580c" strokeWidth="1" />
                            <line x1="14" y1="2" x2="14" y2="16" stroke="#ea580c" strokeWidth="1" />
                            <line x1="21" y1="2" x2="21" y2="16" stroke="#ea580c" strokeWidth="1" />
                          </g>
                        ))}
                      </g>

                      {/* Row 2 (Middle Blue): 6 containers */}
                      <g transform="translate(38, 35)">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                          <g key={i} transform={`translate(${i * 30}, 0)`}>
                            <rect x="0" y="0" width="28" height="18" fill="#3b82f6" rx="1" />
                            <line x1="7" y1="2" x2="7" y2="16" stroke="#2563eb" strokeWidth="1" />
                            <line x1="14" y1="2" x2="14" y2="16" stroke="#2563eb" strokeWidth="1" />
                            <line x1="21" y1="2" x2="21" y2="16" stroke="#2563eb" strokeWidth="1" />
                          </g>
                        ))}
                      </g>

                      {/* Row 3 (Bottom Orange): 6 containers */}
                      <g transform="translate(38, 55)">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                          <g key={i} transform={`translate(${i * 30}, 0)`}>
                            <rect x="0" y="0" width="28" height="18" fill="#f97316" rx="1" />
                            <line x1="7" y1="2" x2="7" y2="16" stroke="#ea580c" strokeWidth="1" />
                            <line x1="14" y1="2" x2="14" y2="16" stroke="#ea580c" strokeWidth="1" />
                            <line x1="21" y1="2" x2="21" y2="16" stroke="#ea580c" strokeWidth="1" />
                          </g>
                        ))}
                      </g>

                      {/* Ship Cabin / Bridge (Right) */}
                      <rect x="225" y="24" width="50" height="50" fill="#ffffff" rx="2" />
                      <rect x="230" y="40" width="40" height="8" fill="#1d4ed8" rx="1" />
                      <rect x="242" y="12" width="10" height="12" fill="#f97316" />
                      <line x1="262" y1="6" x2="262" y2="24" stroke="#0f172a" strokeWidth="2.5" />

                      {/* Ship Hull */}
                      <path d="M 15 74 L 295 74 L 275 106 L 38 106 Z" fill="#0e2246" />
                      <path d="M 38 102 L 275 102 L 275 106 L 38 106 Z" fill="#f97316" />
                    </g>
                  </svg>
                </div>

                {/* Overlapping Bottom-Right Warehouse Storage Rack & AGV Robot Card */}
                <div className="absolute -bottom-2 -right-1 sm:right-1 w-[240px] sm:w-[285px] bg-white rounded-2xl p-2 sm:p-2.5 shadow-2xl border border-slate-100 z-20">
                  <svg viewBox="0 0 280 180" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Light background base */}
                    <rect width="280" height="180" fill="#eef4ff" rx="12" />

                    {/* Bay 1 */}
                    <g transform="translate(14, 15)">
                      <rect x="0" y="0" width="54" height="145" fill="none" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="48" x2="54" y2="48" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="96" x2="54" y2="96" stroke="#1e293b" strokeWidth="2" />
                      {/* Shelf 1 Items */}
                      <g transform="translate(3, 26)">
                        <rect x="0" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="8" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="16" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="26" y="0" width="8" height="20" fill="#f97316" />
                        <rect x="36" y="0" width="8" height="20" fill="#f97316" />
                      </g>
                      {/* Shelf 2 Items */}
                      <g transform="translate(4, 62)">
                        <rect x="8" y="0" width="26" height="14" fill="#f97316" />
                        <rect x="2" y="16" width="40" height="16" fill="#f97316" />
                      </g>
                      {/* Shelf 3 Items */}
                      <g transform="translate(3, 122)">
                        <rect x="0" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="8" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="16" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="25" y="0" width="8" height="20" fill="#f97316" />
                        <rect x="35" y="0" width="8" height="20" fill="#f97316" />
                      </g>
                    </g>

                    {/* Bay 2 */}
                    <g transform="translate(76, 15)">
                      <rect x="0" y="0" width="54" height="145" fill="none" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="48" x2="54" y2="48" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="96" x2="54" y2="96" stroke="#1e293b" strokeWidth="2" />
                      {/* Shelf 2 Items: Blue crates pyramid */}
                      <g transform="translate(4, 62)">
                        <rect x="12" y="0" width="22" height="14" fill="#3b82f6" />
                        <rect x="2" y="16" width="42" height="16" fill="#3b82f6" />
                      </g>
                      {/* Shelf 3 Items: Orange boxes */}
                      <g transform="translate(4, 112)">
                        <rect x="8" y="0" width="30" height="14" fill="#f97316" />
                        <rect x="2" y="16" width="42" height="16" fill="#f97316" />
                      </g>
                    </g>

                    {/* Bay 3 */}
                    <g transform="translate(138, 15)">
                      <rect x="0" y="0" width="54" height="145" fill="none" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="48" x2="54" y2="48" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="96" x2="54" y2="96" stroke="#1e293b" strokeWidth="2" />
                      {/* Shelf 1 Items */}
                      <g transform="translate(4, 26)">
                        <rect x="4" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="12" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="20" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="30" y="0" width="8" height="20" fill="#f97316" />
                      </g>
                      {/* Shelf 3 Items */}
                      <g transform="translate(4, 122)">
                        <rect x="0" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="8" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="16" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="24" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="32" y="0" width="8" height="20" fill="#f97316" />
                      </g>
                    </g>

                    {/* Bay 4 with AGV Robot */}
                    <g transform="translate(200, 15)">
                      <rect x="0" y="0" width="62" height="145" fill="none" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="48" x2="62" y2="48" stroke="#1e293b" strokeWidth="2" />
                      <line x1="0" y1="96" x2="62" y2="96" stroke="#1e293b" strokeWidth="2" />
                      {/* Shelf 1 Items */}
                      <g transform="translate(4, 26)">
                        <rect x="4" y="0" width="8" height="20" fill="#f97316" />
                        <rect x="14" y="0" width="8" height="20" fill="#f97316" />
                        <rect x="24" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="32" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="40" y="0" width="6" height="20" fill="#3b82f6" />
                      </g>
                      {/* Shelf 2 Items */}
                      <g transform="translate(4, 74)">
                        <rect x="4" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="12" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="20" y="0" width="6" height="20" fill="#3b82f6" />
                        <rect x="30" y="0" width="8" height="20" fill="#f97316" />
                        <rect x="40" y="0" width="8" height="20" fill="#f97316" />
                      </g>
                    </g>

                    {/* AGV Autonomous Warehouse Robot (Moved Downward) */}
                    <g transform="translate(196, 138)">
                      <line x1="16" y1="-8" x2="16" y2="0" stroke="#f97316" strokeWidth="2" />
                      <circle cx="16" cy="-9" r="2.5" fill="#f97316" />
                      <rect x="0" y="0" width="34" height="22" rx="4" fill="#f97316" />
                      <circle cx="17" cy="8" r="3" fill="#1e293b" />
                      <circle cx="17" cy="8" r="1.5" fill="#38bdf8" />
                      <circle cx="7" cy="24" r="5" fill="#0f172a" />
                      <circle cx="27" cy="24" r="5" fill="#0f172a" />
                    </g>
                  </svg>
                </div>

                {/* Overlapping Floating Badge (Bottom-Left) */}
                <div className="absolute -bottom-5 left-0 sm:left-2 bg-white rounded-2xl py-3 px-5 shadow-2xl border border-slate-100 flex items-center gap-3.5 z-30">
                  <div className="w-11 h-11 rounded-full bg-[#f97316] flex items-center justify-center text-white shrink-0 shadow-md">
                    <Clock className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div className="text-left">
                    <span className="block text-base sm:text-lg font-black text-[#0B1E46] leading-tight">
                      12 years
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-500 font-medium leading-tight mt-0.5">
                      of moving cargo
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Content */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs font-black uppercase tracking-wider">
                  OUR STORY
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B1E46] tracking-tight leading-[1.15]">
                  Started with one truck <br />
                  <span className="text-[#ff7824]">and a big idea.</span>
                </h2>

                <div className="space-y-4 text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
                  <p>
                    EasyFly Logistics began in 2012 with a single box truck and a simple
                    belief: shipping shouldn’t feel complicated. Our founders had spent
                    years inside big carriers, watching customers chase updates and
                    decode invoices.
                  </p>
                  <p>
                    Today we move cargo by air, sea and road in 120+ countries. What
                    hasn’t changed is the promise: clear pricing, honest timelines and a
                    real person one call away.
                  </p>
                </div>

                {/* 3 Stats Numbers with Vertical Divider Lines */}
                <div className="pt-6 grid grid-cols-3 gap-0 border-t border-slate-100">
                  <div className="pr-4 sm:pr-6">
                    <span className="block text-3xl sm:text-4xl font-black text-[#0B1E46] tracking-tight">
                      12
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-500 font-medium mt-1">
                      Years in freight
                    </span>
                  </div>
                  <div className="border-l border-slate-200 px-4 sm:px-6">
                    <span className="block text-3xl sm:text-4xl font-black text-[#0B1E46] tracking-tight">
                      120+
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-500 font-medium mt-1">
                      Countries
                    </span>
                  </div>
                  <div className="border-l border-slate-200 pl-4 sm:pl-6">
                    <span className="block text-3xl sm:text-4xl font-black text-[#0B1E46] tracking-tight">
                      38
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-500 font-medium mt-1">
                      Global offices
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. MILESTONES SECTION (Exact 100% Match of Reference Image) */}
        <section className="bg-[#eaf2ff] pt-0 pb-16 sm:pb-24 relative overflow-hidden">
          {/* Top Wave Transition from Our Story (White) into Milestones (#eaf2ff) */}
          <div className="w-full overflow-hidden leading-none -mb-1">
            <svg
              viewBox="0 0 1440 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-20 sm:h-28 lg:h-36 block"
              preserveAspectRatio="none"
            >
              <path
                d="M 0 0 L 0 80 C 190 10, 370 125, 550 60 C 730 8, 910 120, 1090 48 C 1250 8, 1370 98, 1440 52 L 1440 0 Z"
                fill="#ffffff"
              />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
            <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
              <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs font-black uppercase tracking-wider mb-3">
                MILESTONES
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0B1E46] tracking-tight leading-tight">
                Twelve years, five big leaps.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-500 font-normal">
                From a single truck to a global network, here’s how EasyFly grew up.
              </p>
            </div>

            {/* Timeline Cards Grid */}
            <div className="relative">
              {/* Continuous Dashed Connecting Line (Desktop) */}
              <div className="hidden lg:block absolute top-[43px] left-[10%] right-[10%] h-0.5 border-t-[2.5px] border-dashed border-[#ff7824] z-0" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 relative z-10">
                {MILESTONES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex flex-col items-center text-center">
                      {/* Year and Target Circle Node */}
                      <div className="mb-5 flex flex-col items-center">
                        <span className="text-lg sm:text-xl font-black text-[#ff7824] mb-2 tracking-tight">
                          {item.year}
                        </span>
                        {/* Concentric Circle Target Node */}
                        <div className="w-7 h-7 rounded-full bg-white border-[2.5px] border-[#ff7824] shadow-sm flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#ff7824]" />
                        </div>
                      </div>

                      {/* Milestone Card Content */}
                      <div className="w-full flex-1 bg-white rounded-[22px] p-6 shadow-[0_10px_25px_rgba(15,23,42,0.06)] border border-slate-100/90 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <div className="w-12 h-12 rounded-full bg-[#e8f1fd] text-[#1d5ac9] flex items-center justify-center mb-4 shadow-sm">
                          {item.year === "2018" ? (
                            /* Cargo Ship Icon for Ocean & Warehousing */
                            <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#1d5ac9]" fill="currentColor">
                              <path d="M3 14 L21 14 L18.5 19 L5.5 19 Z" />
                              <rect x="7" y="9" width="3" height="4" />
                              <rect x="11" y="7" width="3" height="6" />
                              <rect x="15" y="9" width="3" height="4" />
                            </svg>
                          ) : (
                            <Icon className="w-6 h-6 stroke-[2]" />
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-[#0B1E46] mb-1.5 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-normal">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. OUR MISSION & VALUES */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Dark Mission Card (Exact 100% Match of Reference Images) */}
              <div
                className="lg:col-span-5 rounded-[32px] p-7 sm:p-9 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden min-h-[460px]"
                style={{
                  background:
                    "linear-gradient(135deg, #0b285f 0%, #0e3b8a 35%, #1355cd 75%, #1860df 100%)",
                }}
              >
                {/* Top-Right Orange Semi-Circle & Concentric Arcs */}
                <div className="absolute -top-6 -right-6 w-36 h-36 rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />
                <svg
                  className="absolute top-0 right-0 w-[280px] h-[280px] pointer-events-none z-0"
                  viewBox="0 0 280 280"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="260"
                    cy="20"
                    r="85"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="260"
                    cy="20"
                    r="150"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="260"
                    cy="20"
                    r="215"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Bottom-Left Brand Orange Semi-Circle Overlay */}
                <svg
                  className="absolute bottom-0 left-0 w-[300px] h-[300px] pointer-events-none z-0"
                  viewBox="0 0 300 300"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="0" cy="300" r="210" fill="#ff7824" fillOpacity="0.10" />
                </svg>

                {/* Main Card Content */}
                <div className="relative z-10 space-y-5">
                  {/* Top-Left Target Badge & Pill */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#f97316] flex items-center justify-center text-white shadow-lg shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-7 h-7 sm:w-8 sm:h-8"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <circle cx="12" cy="12" r="9.5" stroke="white" strokeWidth="2" />
                        <circle cx="12" cy="12" r="5.5" stroke="white" strokeWidth="2" />
                        <circle cx="12" cy="12" r="2" fill="white" />
                      </svg>
                    </div>

                    <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#081a3e]/60 backdrop-blur-sm text-[#ff9248] text-xs font-black uppercase tracking-wider">
                      OUR MISSION
                    </div>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-white leading-[1.18] tracking-tight pt-1">
                    To make global freight <br />
                    feel as easy as sending <br />
                    <span className="text-[#ff9248]">a message.</span>
                  </h2>

                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-normal pt-1 max-w-sm">
                    We believe every business, big or small, deserves world-class
                    logistics without the world-class headache.
                  </p>
                </div>

                {/* Bottom Vision Block (Over darker semi-circle) */}
                <div className="mt-8 pt-2 relative z-10">
                  <p className="text-xs sm:text-sm font-bold text-[#ff9248] tracking-normal mb-1">
                    Our vision
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white leading-snug">
                    The world’s most trusted freight partner.
                  </p>
                </div>
              </div>

              {/* Right 2x2 Values Grid (Exact 100% Match of Reference Image 1) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Value 1: Reliability */}
                <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-100/90 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Top-Right Accent Dot */}
                  <div className="absolute top-6 right-6 w-2.5 h-2.5 rounded-full bg-[#ffb787]" />

                  <div>
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#ff6818] text-white flex items-center justify-center mb-5 shadow-sm">
                      <ShieldCheck className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#0B1E46] mb-2 tracking-tight">
                      Reliability
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      We do what we say, when we say. Every shipment, every time.
                    </p>
                  </div>
                </div>

                {/* Value 2: Transparency */}
                <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-100/90 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Top-Right Accent Dot */}
                  <div className="absolute top-6 right-6 w-2.5 h-2.5 rounded-full bg-[#ffb787]" />

                  <div>
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#1d64e8] text-white flex items-center justify-center mb-5 shadow-sm">
                      <Search className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#0B1E46] mb-2 tracking-tight">
                      Transparency
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      Itemised pricing and live visibility, with no fine print.
                    </p>
                  </div>
                </div>

                {/* Value 3: Speed with care */}
                <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-100/90 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Top-Right Accent Dot */}
                  <div className="absolute top-6 right-6 w-2.5 h-2.5 rounded-full bg-[#ffb787]" />

                  <div>
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#1d64e8] text-white flex items-center justify-center mb-5 shadow-sm">
                      <Zap className="w-7 h-7 stroke-[2] fill-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#0B1E46] mb-2 tracking-tight">
                      Speed with care
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      Fast is only good when your cargo arrives in one piece.
                    </p>
                  </div>
                </div>

                {/* Value 4: People first */}
                <div className="bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-slate-100/90 relative flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  {/* Top-Right Accent Dot */}
                  <div className="absolute top-6 right-6 w-2.5 h-2.5 rounded-full bg-[#ffb787]" />

                  <div>
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#ff6818] text-white flex items-center justify-center mb-5 shadow-sm">
                      <Heart className="w-7 h-7 stroke-[2] fill-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-black text-[#0B1E46] mb-2 tracking-tight">
                      People first
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      Great logistics is built by people who genuinely care.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. STATS ORANGE BAR (Exact 100% Match of Reference Image 2) */}
        <section
          className="relative text-white py-12 sm:py-14 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #ff7824 0%, #ff8838 45%, #f96810 100%)",
          }}
        >
          {/* Top-Left Dot Matrix Grid */}
          <div className="absolute top-4 sm:top-5 left-6 sm:left-10 lg:left-16 pointer-events-none z-0">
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
                    fillOpacity="0.28"
                  />
                ))
              )}
            </svg>
          </div>

          {/* Top-Center Semi-Circle (Touching Top Border) */}
          <svg
            className="absolute top-0 left-1/2 -translate-x-1/4 w-[280px] h-[140px] pointer-events-none z-0"
            viewBox="0 0 280 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="140" cy="0" r="140" fill="white" fillOpacity="0.08" />
          </svg>

          {/* Bottom-Left Semi-Circle (Touching Bottom Border) */}
          <svg
            className="absolute bottom-0 left-[22%] -translate-x-1/2 w-[220px] h-[110px] pointer-events-none z-0"
            viewBox="0 0 220 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="110" cy="110" r="110" fill="white" fillOpacity="0.07" />
          </svg>

          {/* Bottom-Right Semi-Circle (Pushed Flush to Right & Bottom Border) */}
          <svg
            className="absolute bottom-0 right-0 w-[240px] h-[200px] pointer-events-none z-0"
            viewBox="0 0 240 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="240" cy="200" r="190" fill="white" fillOpacity="0.10" />
          </svg>

          {/* Stat Items with Divider Lines */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 text-center items-center">
              {/* Stat 1 */}
              <div className="px-4">
                <span className="block text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-tight">
                  850k+
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/95 mt-1.5 block">
                  Shipments delivered yearly
                </span>
              </div>

              {/* Stat 2 */}
              <div className="px-4 border-l-0 sm:border-l border-white/25">
                <span className="block text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-tight">
                  2,400+
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/95 mt-1.5 block">
                  Business customers
                </span>
              </div>

              {/* Stat 3 */}
              <div className="px-4 border-l-0 lg:border-l border-white/25">
                <span className="block text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-tight">
                  99.2%
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/95 mt-1.5 block">
                  On-time delivery rate
                </span>
              </div>

              {/* Stat 4 */}
              <div className="px-4 border-l-0 sm:border-l border-white/25">
                <span className="block text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-tight">
                  4.9/5
                </span>
                <span className="text-xs sm:text-sm font-medium text-white/95 mt-1.5 block">
                  Average customer rating
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 6. LEADERSHIP TEAM */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#ffe8d6] text-[#ff7824] text-xs font-bold uppercase tracking-wider mb-3">
                LEADERSHIP
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Meet the people steering EasyFly.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                A team with 60+ combined years in freight, technology and customer care.
              </p>
            </div>

            {/* 4 Leaders Grid (Exact 100% Match of Reference Image 2) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {LEADERSHIP_TEAM.map((member, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-[32px] border border-slate-100 shadow-[0_12px_36px_rgba(15,23,42,0.07)] overflow-hidden flex flex-col items-center text-center relative hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 pb-7"
                >
                  {/* Top Half Light-Blue Background Container */}
                  <div className="w-full bg-[#edf4fc] pt-8 pb-7 px-4 flex justify-center items-center relative">
                    {/* Top-Right Soft Grey/Slate Semi-Circle */}
                    <div className="absolute -top-6 -right-6 w-36 h-36 rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />

                    {/* Left-Bottom Semi-Circle Crossing the Dividing Border Line (Lighter Tint) */}
                    <div className="absolute top-[42%] -left-12 w-36 h-36 rounded-full bg-[#d6dfea]/[0.30] pointer-events-none z-10" />

                    {/* Portrait Avatar with Thick White Ring (Illustrated Vector Face) */}
                    <div className="relative z-20 w-36 h-36 rounded-full bg-white ring-4 ring-white shadow-md overflow-hidden flex items-end justify-center">
                      <svg viewBox="0 0 100 100" className="w-full h-full">
                        {idx === 0 && (
                          /* Elena Marsh */
                          <>
                            <circle cx="50" cy="50" r="50" fill="#dbeafe" />
                            {/* Hair Background */}
                            <path d="M 32 46 C 32 20, 68 20, 68 46 C 68 68, 62 76, 62 76 C 62 76, 56 68, 56 50 C 56 34, 44 34, 44 50 C 44 68, 38 76, 38 76 C 38 76, 32 68, 32 46 Z" fill="#3e2718" />
                            {/* Face & Neck */}
                            <circle cx="50" cy="46" r="16" fill="#ecc2a0" />
                            <rect x="46" y="58" width="8" height="10" fill="#ecc2a0" />
                            {/* Hair Front */}
                            <path d="M 36 46 C 36 26, 64 26, 64 46 C 64 36, 58 30, 50 30 C 42 30, 36 36, 36 46 Z" fill="#3e2718" />
                            {/* Eyes & Smile */}
                            <circle cx="45" cy="46" r="2" fill="#0b2046" />
                            <circle cx="55" cy="46" r="2" fill="#0b2046" />
                            <path d="M 47 51 Q 50 54 53 51" stroke="#0b2046" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                            {/* Dark Navy Top */}
                            <path d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z" fill="#0c2657" />
                          </>
                        )}
                        {idx === 1 && (
                          /* David Okafor */
                          <>
                            <circle cx="50" cy="50" r="50" fill="#e0e7ff" />
                            {/* Face & Neck */}
                            <circle cx="50" cy="46" r="16" fill="#784725" />
                            <rect x="46" y="58" width="8" height="10" fill="#784725" />
                            {/* Hair */}
                            <path d="M 35 44 C 35 26, 65 26, 65 44 C 65 34, 60 30, 50 30 C 40 30, 35 34, 35 44 Z" fill="#181310" />
                            {/* Eyes & Smile */}
                            <circle cx="45" cy="46" r="2" fill="#181310" />
                            <circle cx="55" cy="46" r="2" fill="#181310" />
                            <path d="M 47 51 Q 50 54 53 51" stroke="#181310" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                            {/* Royal Blue Top */}
                            <path d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z" fill="#1d64e8" />
                          </>
                        )}
                        {idx === 2 && (
                          /* Priya Nair */
                          <>
                            <circle cx="50" cy="50" r="50" fill="#fed7aa" />
                            {/* Hair Back */}
                            <path d="M 33 46 C 33 24, 67 24, 67 46 C 67 68, 62 74, 62 74 C 62 74, 57 58, 57 48 C 57 32, 43 32, 43 48 C 43 58, 38 74, 38 74 C 38 74, 33 68, 33 46 Z" fill="#1c1917" />
                            {/* Face & Neck */}
                            <circle cx="50" cy="46" r="16" fill="#b07449" />
                            <rect x="46" y="58" width="8" height="10" fill="#b07449" />
                            {/* Hair Front */}
                            <path d="M 35 46 C 35 26, 65 26, 65 46 C 65 36, 59 30, 50 30 C 41 30, 35 36, 35 46 Z" fill="#1c1917" />
                            {/* Eyes & Smile */}
                            <circle cx="45" cy="46" r="2" fill="#1c1917" />
                            <circle cx="55" cy="46" r="2" fill="#1c1917" />
                            <path d="M 47 51 Q 50 54 53 51" stroke="#1c1917" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                            {/* Orange Top */}
                            <path d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z" fill="#ff7824" />
                          </>
                        )}
                        {idx === 3 && (
                          /* Tom Bellini */
                          <>
                            <circle cx="50" cy="50" r="50" fill="#e0f2fe" />
                            {/* Face & Neck */}
                            <circle cx="50" cy="46" r="16" fill="#ecc2a0" />
                            <rect x="46" y="58" width="8" height="10" fill="#ecc2a0" />
                            {/* Hair */}
                            <path d="M 36 44 C 36 28, 64 28, 64 44 C 64 34, 59 32, 50 32 C 41 32, 36 34, 36 44 Z" fill="#54331a" />
                            {/* Eyes & Smile */}
                            <circle cx="45" cy="46" r="2" fill="#0b2046" />
                            <circle cx="55" cy="46" r="2" fill="#0b2046" />
                            <path d="M 47 51 Q 50 54 53 51" stroke="#0b2046" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                            {/* Navy Suit & Orange Tie */}
                            <path d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z" fill="#0c2657" />
                            <polygon points="50,68 47,88 53,88" fill="#ff7824" />
                          </>
                        )}
                      </svg>
                    </div>
                  </div>

                  {/* Bottom Half Card Content with #0a2557 Text Color */}
                  <div className="pt-5 px-5 flex flex-col items-center">
                    <h3 className="text-lg sm:text-xl font-black text-[#0a2557] tracking-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                      {member.role}
                    </p>

                    {/* Circular Social Buttons (in, x, @) */}
                    <div className="flex items-center gap-2.5 mt-5">
                      <button
                        type="button"
                        aria-label="LinkedIn"
                        className="w-9 h-9 rounded-full bg-[#edf5ff] hover:bg-[#dbeafe] text-[#1d5ac9] flex items-center justify-center font-bold text-xs transition-colors shadow-xs"
                      >
                        in
                      </button>
                      <button
                        type="button"
                        aria-label="X"
                        className="w-9 h-9 rounded-full bg-[#edf5ff] hover:bg-[#dbeafe] text-[#1d5ac9] flex items-center justify-center font-bold text-xs transition-colors shadow-xs"
                      >
                        x
                      </button>
                      <button
                        type="button"
                        aria-label="Email"
                        className="w-9 h-9 rounded-full bg-[#edf5ff] hover:bg-[#dbeafe] text-[#1d5ac9] flex items-center justify-center font-bold text-xs transition-colors shadow-xs"
                      >
                        @
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. SUSTAINABILITY & CERTIFICATIONS (Exact 100% Match of Reference Image 2) */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Unified Soft-Blue Rounded Section Container */}
            <div className="bg-[#edf4fc] rounded-[36px] p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-[0_12px_36px_rgba(15,23,42,0.06)] border border-slate-100/90">
              {/* Top-Right Soft Orange Semi-Circle */}
              <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />

              {/* Left-Bottom Soft Blue Semi-Circle */}
              <div className="absolute bottom-[-10%] -left-12 w-56 h-56 rounded-full bg-[#cbe0f8]/[0.60] pointer-events-none z-0" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
                {/* Left Column: Sustainability Content */}
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs font-black uppercase tracking-wider mb-4">
                    SUSTAINABILITY
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-[#0a2557] tracking-tight leading-tight mb-3">
                    Carbon-smart logistics
                  </h2>

                  <p className="text-sm sm:text-base text-slate-500 font-normal leading-relaxed mb-8 max-w-lg">
                    We optimise every route for fewer miles and lower emissions,
                    and offset what we can’t avoid.
                  </p>

                  {/* 3 Checklist Items with Blue Leaf Badges */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#1d64e8] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Leaf className="w-4 h-4 fill-white" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-[#0a2557]">
                        Route optimisation cuts empty miles by 22%
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#1d64e8] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Leaf className="w-4 h-4 fill-white" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-[#0a2557]">
                        Electric last-mile fleet in 14 cities
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-8 h-8 rounded-full bg-[#1d64e8] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Leaf className="w-4 h-4 fill-white" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-[#0a2557]">
                        Verified carbon-offset option on every quote
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: 2x2 Certifications Grid */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* ISO 9001 */}
                  <div className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_8px_25px_rgba(15,23,42,0.06)] border border-slate-100/90 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#ff6818] text-white flex items-center justify-center mb-4 shadow-sm">
                      <Award className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#0a2557] tracking-tight">
                        ISO 9001
                      </h3>
                      <p className="text-xs text-slate-500 font-normal mt-0.5">
                        Quality management
                      </p>
                    </div>
                  </div>

                  {/* ISO 14001 */}
                  <div className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_8px_25px_rgba(15,23,42,0.06)] border border-slate-100/90 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#1d64e8] text-white flex items-center justify-center mb-4 shadow-sm">
                      <Award className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#0a2557] tracking-tight">
                        ISO 14001
                      </h3>
                      <p className="text-xs text-slate-500 font-normal mt-0.5">
                        Environmental standard
                      </p>
                    </div>
                  </div>

                  {/* IATA Accredited */}
                  <div className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_8px_25px_rgba(15,23,42,0.06)] border border-slate-100/90 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#ff6818] text-white flex items-center justify-center mb-4 shadow-sm">
                      <Award className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#0a2557] tracking-tight">
                        IATA Accredited
                      </h3>
                      <p className="text-xs text-slate-500 font-normal mt-0.5">
                        Air cargo agent
                      </p>
                    </div>
                  </div>

                  {/* C-TPAT Certified */}
                  <div className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[0_8px_25px_rgba(15,23,42,0.06)] border border-slate-100/90 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#1d64e8] text-white flex items-center justify-center mb-4 shadow-sm">
                      <Award className="w-7 h-7 stroke-[2.5]" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#0a2557] tracking-tight">
                        C-TPAT Certified
                      </h3>
                      <p className="text-xs text-slate-500 font-normal mt-0.5">
                        Secure supply chain
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. CALL TO ACTION (CTA) BANNER (Exact 100% Match of Reference Image) */}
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

              {/* Top-Right Dot Matrix Grid (Above Truck) */}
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

              {/* Bottom-Right Subtle Semi-Circle (Pushed Further Down) */}
              <div className="absolute -bottom-36 -right-6 w-80 h-80 rounded-full bg-white/[0.08] pointer-events-none z-0" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-10 pb-7 sm:pb-8 lg:pb-9">
                {/* Left Text & Actions */}
                <div className="lg:col-span-7 space-y-3.5 pb-2 lg:pb-0">
                  <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-black text-white tracking-tight leading-tight">
                    Let’s move your business forward.
                  </h2>
                  <p className="text-xs sm:text-sm text-white/95 max-w-md leading-relaxed font-normal">
                    Talk to a freight expert today. No pressure, no jargon, just a
                    straight answer.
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

                {/* Right Truck Illustration & Dotted Road Line (Shifted upward a little bit) */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end translate-y-3 sm:translate-y-4 lg:translate-y-5 -mb-3 sm:-mb-4 lg:-mb-5">
                  <div className="w-64 sm:w-80 select-none relative">
                    <svg
                      viewBox="0 0 220 85"
                      className="w-full h-auto drop-shadow-xl overflow-visible"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Trailer Box Body (White Top) */}
                      <rect x="15" y="8" width="120" height="50" fill="#FFFFFF" rx="4" />

                      {/* Diagonal Orange Stripe */}
                      <polygon points="15,40 135,18 135,25 15,47" fill="#ff7824" />

                      {/* Blue Lower Container Section */}
                      <polygon points="15,47 135,25 135,58 15,58" fill="#1d64e8" />

                      {/* Blue Circular Highlight Overlay on Blue Area */}
                      <circle cx="102" cy="50" r="16" fill="#5093f8" />

                      {/* Branding Text on Trailer: EasyFly with LOGISTICS underneath */}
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
                      <rect x="15" y="57" width="168" height="4.5" fill="#0c2657" rx="1" />

                      {/* Orange Cab (Front of truck on the Right) */}
                      <path
                        d="M135 24 L160 24 C166 24 172 28 176 35 L184 45 L184 58 L135 58 Z"
                        fill="#ff7824"
                      />

                      {/* Windshield Window (Sky Blue with reflections) */}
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

                      {/* Wheels (2 at rear, 1 at front) */}
                      {/* Rear Wheel 1 */}
                      <circle cx="40" cy="62" r="9" fill="#0c2657" />
                      <circle cx="40" cy="62" r="5" fill="#93c5fd" />
                      <circle cx="40" cy="62" r="2" fill="#0c2657" />

                      {/* Rear Wheel 2 */}
                      <circle cx="60" cy="62" r="9" fill="#0c2657" />
                      <circle cx="60" cy="62" r="5" fill="#93c5fd" />
                      <circle cx="60" cy="62" r="2" fill="#0c2657" />

                      {/* Front Wheel */}
                      <circle cx="157" cy="62" r="9" fill="#0c2657" />
                      <circle cx="157" cy="62" r="5" fill="#93c5fd" />
                      <circle cx="157" cy="62" r="2" fill="#0c2657" />

                      {/* Dashed Road Line extending across */}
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
