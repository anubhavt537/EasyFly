import React from "react";
import Link from "next/link";
import { ArrowRight, Globe, Plane, Check, Snowflake } from "lucide-react";
import { BLOG_POSTS } from "@/lib/data/blog";

export function BlogSection() {
  return (
    <section id="blog" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center px-4 py-1 rounded-full bg-[#ffe8d6] text-[#ff7824] text-xs font-bold uppercase tracking-wider mb-3.5 shadow-sm">
              FROM THE BLOG
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0a1931] tracking-tight leading-tight">
              Insights from the freight floor
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ff7824] hover:text-[#ea580c] transition-colors group self-start sm:self-auto"
          >
            <span>View all articles</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Blog Cards (Matching Image 2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-[28px] sm:rounded-[32px] border border-slate-100 overflow-hidden shadow-xl shadow-blue-950/[0.03] hover:shadow-2xl hover:border-orange-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 1. Air Freight Visual Banner */}
                {post.visualType === "air" && (
                  <div className="relative h-52 sm:h-56 bg-gradient-to-b from-[#2b66ff] via-[#3b82f6] to-[#93c5fd] overflow-hidden flex items-center justify-center p-4">
                    {/* Orange Sun Disc */}
                    <div className="w-14 h-14 rounded-full bg-[#ff7824] absolute top-5 right-8 shadow-sm" />

                    {/* Fluffy Clouds */}
                    {/* Cloud Bottom Left */}
                    <div className="absolute -bottom-4 -left-4 flex items-center opacity-90">
                      <div className="w-14 h-14 rounded-full bg-white" />
                      <div className="w-20 h-20 rounded-full bg-white -ml-7 -mt-2" />
                      <div className="w-14 h-14 rounded-full bg-white -ml-6" />
                    </div>

                    {/* Cloud Bottom Right */}
                    <div className="absolute bottom-2 right-12 flex items-center opacity-85">
                      <div className="w-10 h-10 rounded-full bg-white" />
                      <div className="w-14 h-14 rounded-full bg-white -ml-5 -mt-1" />
                      <div className="w-10 h-10 rounded-full bg-white -ml-4" />
                    </div>

                    {/* Speed Trails */}
                    <div className="absolute left-6 top-24 flex flex-col gap-2 opacity-70">
                      <div className="w-14 h-[2px] bg-white rounded-full" />
                      <div className="w-10 h-[1.5px] bg-white rounded-full ml-4" />
                    </div>

                    {/* Cargo Airplane (Flying Right toward Sun) */}
                    <div className="relative z-10 transform -rotate-6 group-hover:scale-105 transition-transform duration-300">
                      <svg
                        viewBox="0 0 180 75"
                        className="w-44 sm:w-52 h-auto drop-shadow-md"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Fuselage White Top */}
                        <path
                          d="M 15 38 C 15 38, 32 22, 90 20 C 148 18, 170 27, 170 38 C 170 40, 148 41, 90 40 C 32 39, 15 38, 15 38 Z"
                          fill="#FFFFFF"
                        />
                        {/* Fuselage Orange Lower */}
                        <path
                          d="M 15 38 C 15 38, 32 40, 90 40 C 148 41, 170 38, 170 38 C 170 46, 148 51, 90 48 C 32 46, 15 38, 15 38 Z"
                          fill="#FF7824"
                        />
                        {/* Cockpit Nose */}
                        <path d="M 158 29 L 165 33 L 158 35 Z" fill="#0B1E46" />
                        {/* Windows Dots */}
                        <circle cx="146" cy="31" r="1.6" fill="#0B1E46" />
                        <circle cx="140" cy="31" r="1.6" fill="#0B1E46" />
                        <circle cx="134" cy="31" r="1.6" fill="#0B1E46" />
                        <circle cx="128" cy="31" r="1.6" fill="#0B1E46" />
                        <circle cx="122" cy="31" r="1.6" fill="#0B1E46" />
                        <circle cx="116" cy="31" r="1.6" fill="#0B1E46" />
                        {/* EasyFly Cargo Text */}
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
                        {/* Wings & Engine */}
                        <path d="M 82 37 L 120 62 L 108 64 L 74 41 Z" fill="#FF7824" />
                        <path d="M 82 37 L 114 13 L 122 14 L 90 35 Z" fill="#E1EAFA" />
                        <path d="M 88 41 L 102 50 L 96 51 L 84 43 Z" fill="#1C58CA" />
                        {/* Tail Fin */}
                        <path d="M 28 36 L 12 10 L 26 10 L 40 35 Z" fill="#FF7824" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* 2. Cold Chain Visual Banner with Horizon Ground Road & Crisp Snowflakes */}
                {post.visualType === "cold-chain" && (
                  <div className="relative h-52 sm:h-56 bg-[#dce8fa] overflow-hidden flex items-end justify-center pb-3 px-4">
                    {/* Horizon Road / Ground Strip in soft blue (Truck sits firmly on the road) */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-18 bg-[#cadcf5] z-0" />

                    {/* Floating -18°C Badge in Top Right */}
                    <div className="absolute top-4 right-5 px-3 py-1 bg-[#0a1931] text-white rounded-lg text-xs font-black tracking-wide shadow-md z-20">
                      -18°C
                    </div>

                    {/* Geometric Snowflakes in Sky */}
                    <Snowflake className="w-5 h-5 text-[#2563eb] absolute top-4 left-8 opacity-90 select-none pointer-events-none" />
                    <Snowflake className="w-4 h-4 text-[#2563eb] absolute top-3.5 right-14 opacity-90 select-none pointer-events-none" />
                    <Snowflake className="w-3.5 h-3.5 text-[#2563eb] absolute top-8 right-28 opacity-75 select-none pointer-events-none" />
                    <Snowflake className="w-3.5 h-3.5 text-[#2563eb] absolute top-11 left-24 opacity-80 select-none pointer-events-none" />

                    {/* Refrigerated EasyFly Logistics Truck Sitting On The Road */}
                    <div className="relative z-10 group-hover:scale-105 transition-transform duration-300">
                      <svg
                        viewBox="0 0 180 70"
                        className="w-44 sm:w-52 h-auto drop-shadow-md"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Trailer Box Body */}
                        <rect x="5" y="10" width="118" height="42" fill="#FFFFFF" rx="4" />
                        <rect x="7" y="12" width="114" height="38" fill="#F8FAFC" />

                        {/* Lower Blue Banner */}
                        <rect x="5" y="34" width="118" height="18" fill="#1C58CA" rx="0" />

                        {/* Diagonal Orange Accent Stripe */}
                        <path d="M5 38 L35 10 L45 10 L15 38 Z" fill="#FD7D20" />

                        {/* Subtle Blue Arc on Trailer */}
                        <circle cx="102" cy="42" r="14" fill="#2563eb" fillOpacity="0.3" />

                        {/* Branding text on trailer */}
                        <text
                          x="16"
                          y="26"
                          fill="#0E2F6F"
                          fontSize="11"
                          fontWeight="900"
                          fontFamily="sans-serif"
                          letterSpacing="-0.3"
                        >
                          EasyFly
                        </text>
                        <text
                          x="62"
                          y="26"
                          fill="#FD7D20"
                          fontSize="6.5"
                          fontWeight="800"
                          fontFamily="sans-serif"
                          letterSpacing="0.4"
                        >
                          LOGISTICS
                        </text>

                        {/* Snowflake Badge in Blue Square on Trailer */}
                        <rect x="94" y="13" width="22" height="20" rx="3" fill="#ebf2ff" stroke="#93c5fd" strokeWidth="1" />
                        {/* Detailed mini vector snowflake inside badge */}
                        <path
                          d="M105 17 L105 29 M99 23 L111 23 M101 19 L109 27 M101 27 L109 19"
                          stroke="#2563eb"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />

                        {/* Chassis Under-rail */}
                        <rect x="5" y="51" width="168" height="3.5" fill="#0A1931" rx="1" />

                        {/* Cabin */}
                        <path
                          d="M123 18 L152 18 C159 18 166 23 170 31 L174 40 L174 52 L123 52 Z"
                          fill="#FD7D20"
                        />

                        {/* Windshield */}
                        <path
                          d="M133 22 L152 22 C156 22 160 25 162 29 L164 34 L133 34 Z"
                          fill="#BFDBFE"
                        />

                        {/* Headlight & Bumper */}
                        <circle cx="170" cy="44" r="2.5" fill="#FBC02D" />
                        <rect x="166" y="48" width="9" height="4" fill="#0A1931" rx="1" />

                        {/* Wheels with outer tire, inner rim & hub */}
                        {/* Wheel 1 */}
                        <circle cx="30" cy="53" r="9" fill="#0A1931" />
                        <circle cx="30" cy="53" r="5" fill="#BFDBFE" />
                        <circle cx="30" cy="53" r="2.5" fill="#0A1931" />

                        {/* Wheel 2 */}
                        <circle cx="52" cy="53" r="9" fill="#0A1931" />
                        <circle cx="52" cy="53" r="5" fill="#BFDBFE" />
                        <circle cx="52" cy="53" r="2.5" fill="#0A1931" />

                        {/* Wheel 3 (Front) */}
                        <circle cx="148" cy="53" r="9" fill="#0A1931" />
                        <circle cx="148" cy="53" r="5" fill="#BFDBFE" />
                        <circle cx="148" cy="53" r="2.5" fill="#0A1931" />
                      </svg>
                    </div>
                  </div>
                )}

                {/* 3. Customs Visual Banner */}
                {post.visualType === "customs" && (
                  <div className="relative h-52 sm:h-56 bg-gradient-to-br from-[#fff7ed] via-[#ffedd5] to-[#fed7aa]/40 overflow-hidden flex items-center justify-center p-4">
                    {/* Background Decorative Icons */}
                    <div className="absolute top-6 left-6 text-[#2563eb] opacity-90">
                      <Globe className="w-9 h-9" strokeWidth={1.8} />
                    </div>
                    <div className="absolute top-6 right-8 text-[#0a1931] opacity-90">
                      <Plane className="w-8 h-8" strokeWidth={2} />
                    </div>

                    {/* Background Pastel Circle */}
                    <div className="w-24 h-24 rounded-full bg-[#fed7aa]/50 absolute -bottom-4 left-6" />

                    {/* Center Customs Checklist Document */}
                    <div className="relative z-10 w-36 sm:w-40 bg-white rounded-2xl shadow-lg border border-orange-100 p-3.5 flex flex-col justify-between group-hover:scale-105 transition-transform duration-300">
                      {/* Blue Top Clip */}
                      <div className="w-12 h-2.5 bg-[#2563eb] rounded-t-md mx-auto -mt-5 mb-2.5 shadow-sm" />

                      {/* 3 Checklist Items */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <div className="w-full h-1.5 bg-[#e2e8f0] rounded" />
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <div className="w-4/5 h-1.5 bg-[#e2e8f0] rounded" />
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <div className="w-3/4 h-1.5 bg-[#e2e8f0] rounded" />
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="w-3.5 h-3.5 rounded bg-[#cbd5e1] shrink-0" />
                          <div className="w-2/3 h-1.5 bg-[#e2e8f0] rounded" />
                        </div>
                      </div>

                      {/* Orange CLEARED Stamp */}
                      <div className="mt-2 self-end border-2 border-[#ff7824] text-[#ff7824] font-black text-[10px] px-2 py-0.5 rounded uppercase tracking-wider transform -rotate-12 bg-white/95 shadow-sm">
                        CLEARED
                      </div>
                    </div>
                  </div>
                )}

                {/* Content Details */}
                <div className="p-6 sm:p-7">
                  {/* Category Pill */}
                  <div className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#ffe8d6] text-[#ff7824] mb-3">
                    {post.category}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0a1931] group-hover:text-[#ff7824] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                </div>
              </div>

              {/* Card Footer Metadata (Date & Read Time) */}
              <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-100 text-xs text-slate-400 font-medium flex items-center justify-between">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
