"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  ArrowRight,
  Search,
  Check,
  Snowflake,
  Globe,
  Plane,
  Mail,
  Ship,
  Boxes,
  Building2,
  Clock,
  Send,
} from "lucide-react";
import {
  BLOG_POSTS,
  FEATURED_POST,
  BLOG_CATEGORIES,
  POPULAR_READS,
  POPULAR_TAGS,
} from "@/lib/data/blog";
import { TOP_BAR_DATA } from "@/lib/data/navigation";
import { HeroBlogCards } from "@/components/hero/vector/HeroBlogCards";

// Author vector portraits helper (Matching Team Portraits)
function AuthorAvatar({ avatarId }: { avatarId?: number }) {
  return (
    <div className="w-8 h-8 rounded-full bg-white ring-2 ring-slate-100 overflow-hidden shadow-xs shrink-0 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {avatarId === 0 && (
          /* Elena Marsh */
          <>
            <circle cx="50" cy="50" r="50" fill="#dbeafe" />
            <path
              d="M 32 46 C 32 20, 68 20, 68 46 C 68 68, 62 76, 62 76 C 62 76, 56 68, 56 50 C 56 34, 44 34, 44 50 C 44 68, 38 76, 38 76 C 38 76, 32 68, 32 46 Z"
              fill="#3e2718"
            />
            <circle cx="50" cy="46" r="16" fill="#ecc2a0" />
            <rect x="46" y="58" width="8" height="10" fill="#ecc2a0" />
            <path
              d="M 36 46 C 36 26, 64 26, 64 46 C 64 36, 58 30, 50 30 C 42 30, 36 36, 36 46 Z"
              fill="#3e2718"
            />
            <circle cx="45" cy="46" r="2" fill="#0b2046" />
            <circle cx="55" cy="46" r="2" fill="#0b2046" />
            <path
              d="M 47 51 Q 50 54 53 51"
              stroke="#0b2046"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z"
              fill="#0c2657"
            />
          </>
        )}
        {avatarId === 1 && (
          /* David Okafor */
          <>
            <circle cx="50" cy="50" r="50" fill="#e0e7ff" />
            <circle cx="50" cy="46" r="16" fill="#784725" />
            <rect x="46" y="58" width="8" height="10" fill="#784725" />
            <path
              d="M 35 44 C 35 26, 65 26, 65 44 C 65 34, 60 30, 50 30 C 40 30, 35 34, 35 44 Z"
              fill="#181310"
            />
            <circle cx="45" cy="46" r="2" fill="#181310" />
            <circle cx="55" cy="46" r="2" fill="#181310" />
            <path
              d="M 47 51 Q 50 54 53 51"
              stroke="#181310"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z"
              fill="#1d64e8"
            />
          </>
        )}
        {avatarId === 2 && (
          /* Priya Nair */
          <>
            <circle cx="50" cy="50" r="50" fill="#fed7aa" />
            <path
              d="M 33 46 C 33 24, 67 24, 67 46 C 67 68, 62 74, 62 74 C 62 74, 57 58, 57 48 C 57 32, 43 32, 43 48 C 43 58, 38 74, 38 74 C 38 74, 33 68, 33 46 Z"
              fill="#1c1917"
            />
            <circle cx="50" cy="46" r="16" fill="#b07449" />
            <rect x="46" y="58" width="8" height="10" fill="#b07449" />
            <path
              d="M 35 46 C 35 26, 65 26, 65 46 C 65 36, 59 30, 50 30 C 41 30, 35 36, 35 46 Z"
              fill="#1c1917"
            />
            <circle cx="45" cy="46" r="2" fill="#1c1917" />
            <circle cx="55" cy="46" r="2" fill="#1c1917" />
            <path
              d="M 47 51 Q 50 54 53 51"
              stroke="#1c1917"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z"
              fill="#ff7824"
            />
          </>
        )}
        {avatarId === 3 && (
          /* Tom Bellini */
          <>
            <circle cx="50" cy="50" r="50" fill="#e0f2fe" />
            <circle cx="50" cy="46" r="16" fill="#ecc2a0" />
            <rect x="46" y="58" width="8" height="10" fill="#ecc2a0" />
            <path
              d="M 36 44 C 36 28, 64 28, 64 44 C 64 34, 59 32, 50 32 C 41 32, 36 34, 36 44 Z"
              fill="#54331a"
            />
            <circle cx="45" cy="46" r="2" fill="#0b2046" />
            <circle cx="55" cy="46" r="2" fill="#0b2046" />
            <path
              d="M 47 51 Q 50 54 53 51"
              stroke="#0b2046"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 18 100 C 18 72, 32 66, 50 66 C 68 66, 82 72, 82 100 Z"
              fill="#0c2657"
            />
            <polygon points="50,68 47,88 53,88" fill="#ff7824" />
          </>
        )}
      </svg>
    </div>
  );
}

// Vector Graphics for each card type
function CardVisual({
  type,
}: {
  type: string;
}) {
  if (type === "air") {
    return (
      <div className="relative h-48 sm:h-52 bg-gradient-to-b from-[#2b66ff] via-[#3b82f6] to-[#93c5fd] overflow-hidden flex items-center justify-center p-4">
        {/* Orange Sun Disc */}
        <div className="w-13 h-13 rounded-full bg-[#ff7824] absolute top-4 right-8 shadow-sm" />

        {/* Fluffy Clouds */}
        <div className="absolute -bottom-4 -left-4 flex items-center opacity-90">
          <div className="w-12 h-12 rounded-full bg-white" />
          <div className="w-18 h-18 rounded-full bg-white -ml-6 -mt-2" />
          <div className="w-12 h-12 rounded-full bg-white -ml-5" />
        </div>
        <div className="absolute bottom-2 right-10 flex items-center opacity-85">
          <div className="w-9 h-9 rounded-full bg-white" />
          <div className="w-12 h-12 rounded-full bg-white -ml-4 -mt-1" />
          <div className="w-9 h-9 rounded-full bg-white -ml-3" />
        </div>

        {/* Speed Trails */}
        <div className="absolute left-6 top-20 flex flex-col gap-1.5 opacity-70">
          <div className="w-12 h-[2px] bg-white rounded-full" />
          <div className="w-8 h-[1.5px] bg-white rounded-full ml-3" />
        </div>

        {/* Cargo Airplane */}
        <div className="relative z-10 transform -rotate-6 group-hover:scale-105 transition-transform duration-300">
          <svg
            viewBox="0 0 180 75"
            className="w-40 sm:w-48 h-auto drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 15 38 C 15 38, 32 22, 90 20 C 148 18, 170 27, 170 38 C 170 40, 148 41, 90 40 C 32 39, 15 38, 15 38 Z"
              fill="#FFFFFF"
            />
            <path
              d="M 15 38 C 15 38, 32 40, 90 40 C 148 41, 170 38, 170 38 C 170 46, 148 51, 90 48 C 32 46, 15 38, 15 38 Z"
              fill="#FF7824"
            />
            <path d="M 158 29 L 165 33 L 158 35 Z" fill="#0B1E46" />
            <circle cx="146" cy="31" r="1.6" fill="#0B1E46" />
            <circle cx="140" cy="31" r="1.6" fill="#0B1E46" />
            <circle cx="134" cy="31" r="1.6" fill="#0B1E46" />
            <circle cx="128" cy="31" r="1.6" fill="#0B1E46" />
            <circle cx="122" cy="31" r="1.6" fill="#0B1E46" />
            <circle cx="116" cy="31" r="1.6" fill="#0B1E46" />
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
            <path d="M 82 37 L 120 62 L 108 64 L 74 41 Z" fill="#FF7824" />
            <path d="M 82 37 L 114 13 L 122 14 L 90 35 Z" fill="#E1EAFA" />
            <path d="M 88 41 L 102 50 L 96 51 L 84 43 Z" fill="#1C58CA" />
            <path d="M 28 36 L 12 10 L 26 10 L 40 35 Z" fill="#FF7824" />
          </svg>
        </div>
      </div>
    );
  }

  if (type === "cold-chain") {
    return (
      <div className="relative h-48 sm:h-52 bg-[#dce8fa] overflow-hidden flex items-end justify-center pb-2.5 px-4">
        {/* Horizon Road */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-[#cadcf5] z-0" />

        {/* -18°C Badge */}
        <div className="absolute top-3.5 right-4 px-2.5 py-1 bg-[#0a1931] text-white rounded-lg text-[11px] font-black tracking-wide shadow-md z-20">
          -18°C
        </div>

        {/* Snowflakes */}
        <Snowflake className="w-4 h-4 text-[#2563eb] absolute top-3.5 left-6 opacity-90 select-none pointer-events-none" />
        <Snowflake className="w-3.5 h-3.5 text-[#2563eb] absolute top-3 right-14 opacity-90 select-none pointer-events-none" />
        <Snowflake className="w-3 h-3 text-[#2563eb] absolute top-7 right-24 opacity-75 select-none pointer-events-none" />
        <Snowflake className="w-3 h-3 text-[#2563eb] absolute top-9 left-20 opacity-80 select-none pointer-events-none" />

        {/* Cold Chain Truck */}
        <div className="relative z-10 group-hover:scale-105 transition-transform duration-300">
          <svg
            viewBox="0 0 180 70"
            className="w-40 sm:w-48 h-auto drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="5" y="10" width="118" height="42" fill="#FFFFFF" rx="4" />
            <rect x="7" y="12" width="114" height="38" fill="#F8FAFC" />
            <rect x="5" y="34" width="118" height="18" fill="#1C58CA" rx="0" />
            <path d="M5 38 L35 10 L45 10 L15 38 Z" fill="#FD7D20" />
            <circle cx="102" cy="42" r="14" fill="#2563eb" fillOpacity="0.3" />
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
            <rect x="94" y="13" width="22" height="20" rx="3" fill="#ebf2ff" stroke="#93c5fd" strokeWidth="1" />
            <path
              d="M105 17 L105 29 M99 23 L111 23 M101 19 L109 27 M101 27 L109 19"
              stroke="#2563eb"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <rect x="5" y="51" width="168" height="3.5" fill="#0A1931" rx="1" />
            <path
              d="M123 18 L152 18 C159 18 166 23 170 31 L174 40 L174 52 L123 52 Z"
              fill="#FD7D20"
            />
            <path
              d="M133 22 L152 22 C156 22 160 25 162 29 L164 34 L133 34 Z"
              fill="#BFDBFE"
            />
            <circle cx="170" cy="44" r="2.5" fill="#FBC02D" />
            <rect x="166" y="48" width="9" height="4" fill="#0A1931" rx="1" />
            <circle cx="30" cy="53" r="9" fill="#0A1931" />
            <circle cx="30" cy="53" r="5" fill="#BFDBFE" />
            <circle cx="30" cy="53" r="2.5" fill="#0A1931" />
            <circle cx="52" cy="53" r="9" fill="#0A1931" />
            <circle cx="52" cy="53" r="5" fill="#BFDBFE" />
            <circle cx="52" cy="53" r="2.5" fill="#0A1931" />
            <circle cx="148" cy="53" r="9" fill="#0A1931" />
            <circle cx="148" cy="53" r="5" fill="#BFDBFE" />
            <circle cx="148" cy="53" r="2.5" fill="#0A1931" />
          </svg>
        </div>
      </div>
    );
  }

  if (type === "customs") {
    return (
      <div className="relative h-48 sm:h-52 bg-gradient-to-br from-[#fff7ed] via-[#ffedd5] to-[#fed7aa]/40 overflow-hidden flex items-center justify-center p-4">
        <div className="absolute top-5 left-5 text-[#2563eb] opacity-80">
          <Globe className="w-8 h-8" strokeWidth={1.8} />
        </div>
        <div className="absolute top-5 right-6 text-[#0a1931] opacity-80">
          <Plane className="w-7 h-7" strokeWidth={2} />
        </div>
        <div className="w-20 h-20 rounded-full bg-[#fed7aa]/50 absolute -bottom-3 left-6" />

        {/* Center Customs Checklist Document */}
        <div className="relative z-10 w-32 sm:w-36 bg-white rounded-xl shadow-lg border border-orange-100 p-3 flex flex-col justify-between group-hover:scale-105 transition-transform duration-300">
          <div className="w-10 h-2 bg-[#2563eb] rounded-t mx-auto -mt-4 mb-2 shadow-xs" />
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                <Check className="w-2 h-2 stroke-[3]" />
              </div>
              <div className="w-full h-1.5 bg-[#e2e8f0] rounded" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                <Check className="w-2 h-2 stroke-[3]" />
              </div>
              <div className="w-4/5 h-1.5 bg-[#e2e8f0] rounded" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                <Check className="w-2 h-2 stroke-[3]" />
              </div>
              <div className="w-3/4 h-1.5 bg-[#e2e8f0] rounded" />
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded bg-[#cbd5e1] shrink-0" />
              <div className="w-2/3 h-1.5 bg-[#e2e8f0] rounded" />
            </div>
          </div>
          <div className="mt-1.5 self-end border-2 border-[#ff7824] text-[#ff7824] font-black text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider transform -rotate-12 bg-white/95 shadow-xs">
            CLEARED
          </div>
        </div>
      </div>
    );
  }

  if (type === "last-mile") {
    return (
      <div className="relative h-48 sm:h-52 bg-[#d8e8fe] overflow-hidden flex items-end justify-center select-none group-hover:scale-[1.02] transition-transform duration-300">
        <svg viewBox="0 0 200 120" className="w-full h-full object-cover" fill="none">
          {/* Sky */}
          <rect width="200" height="120" fill="#d8e8fe" />

          {/* Clouds in upper sky */}
          {/* Left cloud */}
          <g transform="translate(16, 8)" opacity="0.95">
            <circle cx="10" cy="12" r="10" fill="#ffffff" />
            <circle cx="22" cy="7" r="13" fill="#ffffff" />
            <circle cx="34" cy="12" r="9" fill="#ffffff" />
          </g>
          {/* Right cloud */}
          <g transform="translate(138, 8)" opacity="0.95">
            <circle cx="10" cy="12" r="10" fill="#ffffff" />
            <circle cx="22" cy="7" r="13" fill="#ffffff" />
            <circle cx="34" cy="12" r="9" fill="#ffffff" />
          </g>

          {/* Arched Orange Delivery Route */}
          <path
            d="M 36 22 Q 100 -2 164 26"
            stroke="#ff7824"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            fill="none"
          />

          {/* Left Location Pin */}
          <g transform="translate(30, 10)">
            <path
              d="M 6 22 C 6 22 0 14 0 9 C 0 4 2.7 0 6 0 C 9.3 0 12 4 12 9 C 12 14 6 22 6 22 Z"
              fill="#ff7824"
            />
            <circle cx="6" cy="8" r="2.8" fill="#ffffff" />
          </g>

          {/* Right Location Pin */}
          <g transform="translate(158, 18)">
            <path
              d="M 6 18 C 6 18 0 11 0 7 C 0 3 2.7 0 6 0 C 9.3 0 12 3 12 7 C 12 11 6 18 6 18 Z"
              fill="#ff7824"
            />
            <circle cx="6" cy="6" r="2.5" fill="#ffffff" />
          </g>

          {/* Buildings */}
          {/* Building 1 (Far Left - Bright Blue) */}
          <rect x="0" y="20" width="20" height="64" fill="#1864f4" />
          <rect x="3" y="24" width="4" height="4" fill="#fde047" />
          <rect x="11" y="24" width="4" height="4" fill="#fde047" />
          <rect x="3" y="32" width="4" height="4" fill="#fde047" />
          <rect x="11" y="32" width="4" height="4" fill="#fde047" />
          <rect x="3" y="40" width="4" height="4" fill="#fde047" />
          <rect x="11" y="40" width="4" height="4" fill="#fde047" />
          <rect x="3" y="48" width="4" height="4" fill="#fde047" />
          <rect x="11" y="48" width="4" height="4" fill="#fde047" />
          <rect x="3" y="56" width="4" height="4" fill="#fde047" />
          <rect x="11" y="56" width="4" height="4" fill="#fde047" />
          <rect x="3" y="64" width="4" height="4" fill="#fde047" />
          <rect x="11" y="64" width="4" height="4" fill="#fde047" />
          <rect x="3" y="72" width="4" height="4" fill="#fde047" />
          <rect x="11" y="72" width="4" height="4" fill="#fde047" />

          {/* Building 2 (Dark Navy) */}
          <rect x="22" y="36" width="22" height="48" fill="#0d244f" />
          <rect x="26" y="40" width="4" height="4" fill="#fde047" />
          <rect x="34" y="40" width="4" height="4" fill="#fde047" />
          <rect x="26" y="48" width="4" height="4" fill="#fde047" />
          <rect x="34" y="48" width="4" height="4" fill="#fde047" />
          <rect x="26" y="56" width="4" height="4" fill="#fde047" />
          <rect x="34" y="56" width="4" height="4" fill="#fde047" />
          <rect x="26" y="64" width="4" height="4" fill="#fde047" />
          <rect x="34" y="64" width="4" height="4" fill="#fde047" />
          <rect x="26" y="72" width="4" height="4" fill="#fde047" />
          <rect x="34" y="72" width="4" height="4" fill="#fde047" />

          {/* Building 3 (Bright Blue - 3 cols) */}
          <rect x="46" y="30" width="28" height="54" fill="#2563eb" />
          <rect x="49" y="35" width="4" height="4" fill="#fde047" />
          <rect x="58" y="35" width="4" height="4" fill="#fde047" />
          <rect x="67" y="35" width="4" height="4" fill="#fde047" />
          <rect x="49" y="44" width="4" height="4" fill="#fde047" />
          <rect x="58" y="44" width="4" height="4" fill="#fde047" />
          <rect x="67" y="44" width="4" height="4" fill="#fde047" />
          <rect x="49" y="53" width="4" height="4" fill="#fde047" />
          <rect x="58" y="53" width="4" height="4" fill="#fde047" />
          <rect x="67" y="53" width="4" height="4" fill="#fde047" />
          <rect x="49" y="62" width="4" height="4" fill="#fde047" />
          <rect x="58" y="62" width="4" height="4" fill="#fde047" />
          <rect x="67" y="62" width="4" height="4" fill="#fde047" />
          <rect x="49" y="71" width="4" height="4" fill="#fde047" />
          <rect x="58" y="71" width="4" height="4" fill="#fde047" />
          <rect x="67" y="71" width="4" height="4" fill="#fde047" />

          {/* Building 4 (Navy/Slate) */}
          <rect x="76" y="44" width="22" height="40" fill="#1e3a68" />
          <rect x="80" y="49" width="4" height="4" fill="#fde047" />
          <rect x="88" y="49" width="4" height="4" fill="#fde047" />
          <rect x="80" y="58" width="4" height="4" fill="#fde047" />
          <rect x="88" y="58" width="4" height="4" fill="#fde047" />
          <rect x="80" y="67" width="4" height="4" fill="#fde047" />
          <rect x="88" y="67" width="4" height="4" fill="#fde047" />

          {/* Building 5 (Medium Blue) */}
          <rect x="100" y="36" width="22" height="48" fill="#1d4ed8" />
          <rect x="104" y="41" width="4" height="4" fill="#fde047" />
          <rect x="112" y="41" width="4" height="4" fill="#fde047" />
          <rect x="104" y="50" width="4" height="4" fill="#fde047" />
          <rect x="112" y="50" width="4" height="4" fill="#fde047" />
          <rect x="104" y="59" width="4" height="4" fill="#fde047" />
          <rect x="112" y="59" width="4" height="4" fill="#fde047" />
          <rect x="104" y="68" width="4" height="4" fill="#fde047" />
          <rect x="112" y="68" width="4" height="4" fill="#fde047" />

          {/* Building 6 (Royal Blue - 3 cols) */}
          <rect x="124" y="20" width="30" height="64" fill="#185ed0" />
          <rect x="128" y="25" width="4" height="4" fill="#fde047" />
          <rect x="137" y="25" width="4" height="4" fill="#fde047" />
          <rect x="146" y="25" width="4" height="4" fill="#fde047" />
          <rect x="128" y="34" width="4" height="4" fill="#fde047" />
          <rect x="137" y="34" width="4" height="4" fill="#fde047" />
          <rect x="146" y="34" width="4" height="4" fill="#fde047" />
          <rect x="128" y="43" width="4" height="4" fill="#fde047" />
          <rect x="137" y="43" width="4" height="4" fill="#fde047" />
          <rect x="146" y="43" width="4" height="4" fill="#fde047" />
          <rect x="128" y="52" width="4" height="4" fill="#fde047" />
          <rect x="137" y="52" width="4" height="4" fill="#fde047" />
          <rect x="146" y="52" width="4" height="4" fill="#fde047" />
          <rect x="128" y="61" width="4" height="4" fill="#fde047" />
          <rect x="137" y="61" width="4" height="4" fill="#fde047" />
          <rect x="146" y="61" width="4" height="4" fill="#fde047" />
          <rect x="128" y="70" width="4" height="4" fill="#fde047" />
          <rect x="137" y="70" width="4" height="4" fill="#fde047" />
          <rect x="146" y="70" width="4" height="4" fill="#fde047" />

          {/* Building 7 (Deep Navy) */}
          <rect x="156" y="32" width="22" height="52" fill="#0b1e46" />
          <rect x="160" y="38" width="4" height="4" fill="#fde047" />
          <rect x="168" y="38" width="4" height="4" fill="#fde047" />
          <rect x="160" y="48" width="4" height="4" fill="#fde047" />
          <rect x="168" y="48" width="4" height="4" fill="#fde047" />
          <rect x="160" y="58" width="4" height="4" fill="#fde047" />
          <rect x="168" y="58" width="4" height="4" fill="#fde047" />
          <rect x="160" y="68" width="4" height="4" fill="#fde047" />
          <rect x="168" y="68" width="4" height="4" fill="#fde047" />

          {/* Building 8 (Far Right Blue) */}
          <rect x="180" y="20" width="20" height="64" fill="#1864f4" />
          <rect x="184" y="25" width="4" height="4" fill="#fde047" />
          <rect x="184" y="34" width="4" height="4" fill="#fde047" />
          <rect x="184" y="43" width="4" height="4" fill="#fde047" />
          <rect x="184" y="52" width="4" height="4" fill="#fde047" />
          <rect x="184" y="61" width="4" height="4" fill="#fde047" />
          <rect x="184" y="70" width="4" height="4" fill="#fde047" />

          {/* Road Asphalt */}
          <rect x="0" y="82" width="200" height="38" fill="#1b2e50" />
          {/* Dashed White Center Markings */}
          <line
            x1="0"
            y1="94"
            x2="200"
            y2="94"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeDasharray="14 8"
          />

          {/* Reefer Cargo Truck Driving on Road */}
          <g transform="translate(88, 72)">
            {/* White Cargo Box Top */}
            <path d="M 0 0 L 52 0 L 52 5 L 0 14 Z" fill="#FFFFFF" />
            {/* Angled Orange Stripe */}
            <path d="M 0 14 L 52 5 L 52 8 L 0 17 Z" fill="#ff7824" />
            {/* Blue Container Body */}
            <path d="M 0 17 L 52 8 L 52 21 L 0 21 Z" fill="#2563eb" />
            {/* Light Blue Circle Emblem */}
            <circle cx="38" cy="15" r="5.5" fill="#60a5fa" opacity="0.85" />

            {/* Orange Cab */}
            <path
              d="M 52 6 L 61 6 C 64 6 67 8 68 12 L 71 16 L 71 21 L 52 21 Z"
              fill="#ff7824"
            />
            {/* Cab Window */}
            <path
              d="M 55 8 L 62 8 C 63.5 8 65 9 66 11 L 67 14 L 55 14 Z"
              fill="#bfdbfe"
            />
            {/* Headlight */}
            <circle cx="70" cy="18" r="1" fill="#fde047" />

            {/* Chassis */}
            <rect x="0" y="21" width="68" height="2" fill="#0b1e46" />

            {/* Wheels */}
            {/* Rear 1 */}
            <circle cx="11" cy="23" r="3.8" fill="#0b1e46" />
            <circle cx="11" cy="23" r="1.5" fill="#ffffff" />
            {/* Rear 2 */}
            <circle cx="21" cy="23" r="3.8" fill="#0b1e46" />
            <circle cx="21" cy="23" r="1.5" fill="#ffffff" />
            {/* Front */}
            <circle cx="60" cy="23" r="3.8" fill="#0b1e46" />
            <circle cx="60" cy="23" r="1.5" fill="#ffffff" />
          </g>
        </svg>
      </div>
    );
  }

  if (type === "warehousing") {
    return (
      <div className="relative h-48 sm:h-52 bg-[#f0f5fc] overflow-hidden flex items-end justify-center select-none group-hover:scale-[1.02] transition-transform duration-300">
        <svg viewBox="0 0 200 120" className="w-full h-full object-cover" fill="none">
          {/* Floor */}
          <rect x="0" y="102" width="200" height="18" fill="#d8e6fa" />

          {/* 4 Storage Rack Bays (Navy Blue #0b224d) */}
          {/* Bay 1 */}
          <rect x="10" y="12" width="42" height="90" stroke="#0b224d" strokeWidth="2.8" rx="0.5" fill="none" />
          <line x1="10" y1="42" x2="52" y2="42" stroke="#0b224d" strokeWidth="2.4" />
          <line x1="10" y1="72" x2="52" y2="72" stroke="#0b224d" strokeWidth="2.4" />

          {/* Bay 2 */}
          <rect x="56" y="12" width="42" height="90" stroke="#0b224d" strokeWidth="2.8" rx="0.5" fill="none" />
          <line x1="56" y1="42" x2="98" y2="42" stroke="#0b224d" strokeWidth="2.4" />
          <line x1="56" y1="72" x2="98" y2="72" stroke="#0b224d" strokeWidth="2.4" />

          {/* Bay 3 */}
          <rect x="102" y="12" width="42" height="90" stroke="#0b224d" strokeWidth="2.8" rx="0.5" fill="none" />
          <line x1="102" y1="42" x2="144" y2="42" stroke="#0b224d" strokeWidth="2.4" />
          <line x1="102" y1="72" x2="144" y2="72" stroke="#0b224d" strokeWidth="2.4" />

          {/* Bay 4 */}
          <rect x="148" y="12" width="42" height="90" stroke="#0b224d" strokeWidth="2.8" rx="0.5" fill="none" />
          <line x1="148" y1="42" x2="190" y2="42" stroke="#0b224d" strokeWidth="2.4" />
          <line x1="148" y1="72" x2="190" y2="72" stroke="#0b224d" strokeWidth="2.4" />

          {/* Bay 1 Top: 6 vertical boxes (Blue & Orange) */}
          <rect x="14" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="20" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="26" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="32" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="38" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="44" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />

          {/* Bay 1 Mid: 2 rows of stacked orange boxes */}
          <rect x="15" y="58" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="22" y="58" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="29" y="58" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="36" y="58" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="43" y="58" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="18.5" y="47" width="6" height="10" fill="#ff7824" rx="0.5" />
          <rect x="25.5" y="47" width="6" height="10" fill="#ff7824" rx="0.5" />
          <rect x="32.5" y="47" width="6" height="10" fill="#ff7824" rx="0.5" />
          <rect x="39.5" y="47" width="6" height="10" fill="#ff7824" rx="0.5" />

          {/* Bay 1 Bot: 6 vertical blue boxes */}
          <rect x="14" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="20" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="26" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="32" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="38" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="44" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />

          {/* Bay 2 Mid: 6 vertical blue and orange boxes */}
          <rect x="60" y="54" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="66" y="54" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="72" y="54" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="78" y="54" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="84" y="54" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="90" y="54" width="4" height="16" fill="#ff7824" rx="0.5" />

          {/* Bay 2 Bot: 2 rows of stacked orange boxes */}
          <rect x="61" y="88" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="68" y="88" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="75" y="88" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="82" y="88" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="89" y="88" width="6" height="12" fill="#ff7824" rx="0.5" />
          <rect x="64.5" y="77" width="6" height="10" fill="#ff7824" rx="0.5" />
          <rect x="71.5" y="77" width="6" height="10" fill="#ff7824" rx="0.5" />
          <rect x="78.5" y="77" width="6" height="10" fill="#ff7824" rx="0.5" />
          <rect x="85.5" y="77" width="6" height="10" fill="#ff7824" rx="0.5" />

          {/* Bay 3 Top: 6 vertical blue and orange boxes */}
          <rect x="106" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="112" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="118" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="124" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="130" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="136" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />

          {/* Bay 3 Bot: 6 vertical blue and orange boxes */}
          <rect x="106" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="112" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="118" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="124" y="84" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="130" y="84" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="136" y="84" width="4" height="16" fill="#ff7824" rx="0.5" />

          {/* Bay 4 Top: 6 vertical orange and blue boxes */}
          <rect x="152" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="158" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="164" y="24" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="170" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="176" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="182" y="24" width="4" height="16" fill="#2563eb" rx="0.5" />

          {/* Bay 4 Mid: 6 vertical blue and orange boxes */}
          <rect x="152" y="54" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="158" y="54" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="164" y="54" width="4" height="16" fill="#2563eb" rx="0.5" />
          <rect x="170" y="54" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="176" y="54" width="4" height="16" fill="#ff7824" rx="0.5" />
          <rect x="182" y="54" width="4" height="16" fill="#ff7824" rx="0.5" />

          {/* AGV Robot in Bay 4 Bottom */}
          <g transform="translate(152, 74)">
            <line x1="16" y1="0" x2="16" y2="10" stroke="#ff7824" strokeWidth="2.5" />
            <circle cx="16" cy="0" r="2.5" fill="#ff7824" />
            <rect x="2" y="8" width="28" height="20" rx="4" fill="#ff7824" />
            <circle cx="16" cy="17" r="3.5" fill="#bfdbfe" />
            <rect x="0" y="26" width="32" height="4" rx="1" fill="#0b224d" />
            <circle cx="7" cy="28" r="4.5" fill="#0b224d" />
            <circle cx="7" cy="28" r="2" fill="#ffffff" />
            <circle cx="25" cy="28" r="4.5" fill="#0b224d" />
            <circle cx="25" cy="28" r="2" fill="#ffffff" />
          </g>
        </svg>
      </div>
    );
  }

  // default / ocean freight
  return (
    <div className="relative h-48 sm:h-52 bg-[#5a9cf5] overflow-hidden flex items-end justify-center select-none group-hover:scale-[1.02] transition-transform duration-300">
      <svg viewBox="0 0 200 120" className="w-full h-full object-cover" fill="none">
        {/* Sky */}
        <rect width="200" height="120" fill="#5a9cf5" />

        {/* Big Orange Sun */}
        <circle cx="48" cy="40" r="16" fill="#ff7824" />

        {/* White Clouds */}
        <g transform="translate(18, 48)" opacity="0.9">
          <circle cx="10" cy="10" r="9" fill="#ffffff" />
          <circle cx="21" cy="6" r="11" fill="#ffffff" />
          <circle cx="31" cy="10" r="8" fill="#ffffff" />
        </g>

        <g transform="translate(144, 16)" opacity="0.95">
          <circle cx="10" cy="12" r="10" fill="#ffffff" />
          <circle cx="22" cy="7" r="13" fill="#ffffff" />
          <circle cx="34" cy="12" r="9" fill="#ffffff" />
        </g>

        {/* Cargo Vessel */}
        <g transform="translate(36, 42)">
          {/* Stacked Containers */}
          {/* Tier 1 (Top) */}
          <rect x="18" y="0" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="30" y="0" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="42" y="0" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="54" y="0" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="66" y="0" width="11" height="6" fill="#ff7824" rx="0.5" />

          {/* Tier 2 (Middle) */}
          <rect x="12" y="7" width="11" height="6" fill="#2563eb" rx="0.5" />
          <rect x="24" y="7" width="11" height="6" fill="#2563eb" rx="0.5" />
          <rect x="36" y="7" width="11" height="6" fill="#2563eb" rx="0.5" />
          <rect x="48" y="7" width="11" height="6" fill="#2563eb" rx="0.5" />
          <rect x="60" y="7" width="11" height="6" fill="#2563eb" rx="0.5" />
          <rect x="72" y="7" width="11" height="6" fill="#2563eb" rx="0.5" />

          {/* Tier 3 (Bottom) */}
          <rect x="12" y="14" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="24" y="14" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="36" y="14" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="48" y="14" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="60" y="14" width="11" height="6" fill="#ff7824" rx="0.5" />
          <rect x="72" y="14" width="11" height="6" fill="#ff7824" rx="0.5" />

          {/* Bridge / Deckhouse on Right */}
          <rect x="86" y="8" width="18" height="14" fill="#ffffff" rx="1" />
          <rect x="90" y="12" width="11" height="2.5" fill="#2563eb" />
          <rect x="91" y="2" width="8" height="6" fill="#ffffff" rx="0.5" />
          <rect x="92" y="0" width="3" height="4" fill="#ff7824" />
          <line x1="99" y1="-3" x2="99" y2="2" stroke="#0b224d" strokeWidth="1" />

          {/* Hull */}
          <path d="M 8 20 L 16 31 L 96 31 L 108 20 Z" fill="#0b224d" />
          <rect x="16" y="28" width="82" height="3" fill="#ff7824" />
        </g>

        {/* Multi-Tier Scalloped Ocean Waves */}
        <g transform="translate(0, 78)">
          {/* Upper Ocean Band */}
          <rect x="0" y="0" width="200" height="22" fill="#1d64e8" />
          <path
            d="M 0 6 Q 12 1 25 6 Q 37 11 50 6 Q 62 1 75 6 Q 87 11 100 6 Q 112 1 125 6 Q 137 11 150 6 Q 162 1 175 6 Q 187 11 200 6"
            stroke="#93c5fd"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 0 14 Q 12 9 25 14 Q 37 19 50 14 Q 62 9 75 14 Q 87 19 100 14 Q 112 9 125 14 Q 137 19 150 14 Q 162 9 175 14 Q 187 19 200 14"
            stroke="#60a5fa"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Lower Deep Ocean Band */}
          <rect x="0" y="22" width="200" height="20" fill="#144eb0" />
          <path
            d="M 0 30 Q 12 25 25 30 Q 37 35 50 30 Q 62 25 75 30 Q 87 35 100 30 Q 112 25 125 30 Q 137 35 150 30 Q 162 25 175 30 Q 187 35 200 30"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All posts");
  const [searchQuery, setSearchQuery] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Filtered posts
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All posts" ||
      post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.snippet &&
        post.snippet.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail("");
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION (Linear Gradient Royal Blue with Dots, Semicircles, Waves)*/}
        {/* ========================================================================= */}
        <section
          className="text-white pt-6 sm:pt-8 lg:pt-10 pb-10 sm:pb-12 lg:pb-14 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #072562 0%, #0d388e 35%, #134db8 65%, #185ecf 100%)",
          }}
        >

          {/* Semicircular subtle orange dome on bottom-left */}
          <div className="absolute -bottom-10 -left-6 sm:-left-8 w-[180px] sm:w-[220px] h-[180px] sm:h-[220px] rounded-full bg-[#ff7824]/[0.10] pointer-events-none z-0" />

          {/* 3 Perfectly Equal Sized Waves (Equal Peaks & Equal Dips) at Bottom */}
          <svg
            className="absolute -bottom-[2px] left-0 right-0 w-full h-14 sm:h-18 lg:h-22 pointer-events-none z-10"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 0 80 C 100 80, 140 20, 240 20 C 340 20, 380 80, 480 80 C 580 80, 620 20, 720 20 C 820 20, 860 80, 960 80 C 1060 80, 1100 20, 1200 20 C 1300 20, 1340 80, 1440 80 L 1440 102 L 0 102 Z"
              fill="#FFFFFF"
            />
          </svg>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Heading, Search & Popular Tags */}
              <div className="lg:col-span-7 space-y-4 text-left">
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#072460]/90 border border-white/20 text-[11px] font-extrabold tracking-wider mb-1 shadow-sm">
                  <Link
                    href="/"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    HOME
                  </Link>
                  <span className="text-[#ff7824]">/</span>
                  <span className="text-[#ff7824]">BLOG</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-black text-white tracking-tight leading-[1.08]">
                  Freight insights, tips & <br />
                  industry news
                </h1>

                <p className="text-sm sm:text-base text-white/90 max-w-xl font-normal leading-relaxed pt-1">
                  Practical advice from the people who move your cargo every day.
                </p>

                {/* Search Bar Input */}
                <div className="pt-2 max-w-lg">
                  <div className="relative flex items-center">
                    <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search articles, guides and news…"
                      className="w-full pl-11 pr-14 py-3.5 bg-white rounded-full text-sm font-medium text-[#072460] placeholder:text-slate-400 shadow-xl focus:outline-none focus:ring-2 focus:ring-[#ff7824]"
                    />
                    <button
                      type="button"
                      aria-label="Search"
                      className="absolute right-1.5 w-10 h-10 rounded-full bg-[#ff7824] hover:bg-[#ea6a1a] text-white flex items-center justify-center shadow-md transition-all transform hover:scale-105 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                {/* Popular Tags (Exact Match of Image 2) */}
                <div className="pt-1.5 flex items-center gap-2 flex-wrap text-xs sm:text-[13px]">
                  <span className="font-black text-[#ff8c38] tracking-tight mr-0.5">Popular:</span>
                  {["Customs", "Air rates", "Cold chain", "Peak season"].map(
                    (tag, idx) => (
                      <React.Fragment key={idx}>
                        <button
                          type="button"
                          onClick={() => setSearchQuery(tag)}
                          className="text-[#cce0fc] hover:text-white hover:underline cursor-pointer font-medium transition-colors"
                        >
                          {tag}
                        </button>
                        {idx < 3 && <span className="text-[#93c5fd]/60 font-bold select-none">·</span>}
                      </React.Fragment>
                    )
                  )}
                </div>
              </div>

              {/* Right Column: 3 Floating Fanned Cards matching Image 2 */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end select-none">
                <HeroBlogCards />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. CATEGORY FILTER TABS BAR                                               */}
        {/* ========================================================================= */}
        <section className="py-6 sm:py-8 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
              {BLOG_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13.5px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#ff7824] text-white shadow-md shadow-orange-500/25 border border-[#ff7824]"
                        : "bg-white border border-[#d6e6fe] text-[#072460] hover:border-[#ff7824] hover:text-[#ff7824] shadow-2xs"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. FEATURED ARTICLE BANNER (Exact 100% Match of Reference Image 2)        */}
        {/* ========================================================================= */}
        <section className="py-8 sm:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-[0_8px_30px_rgba(7,36,98,0.12),0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_36px_rgba(7,36,98,0.16)] transition-shadow duration-300 border border-slate-100 group flex flex-col lg:flex-row items-stretch">
              {/* Left Column: Rich Multimodal Illustration (Sky, Sun, Clouds, Airplane, Container Ship & Wave Bands) */}
              <div className="lg:w-[50%] bg-[#5a9cf5] relative overflow-hidden min-h-[280px] sm:min-h-[320px] flex items-end justify-center select-none">
                {/* FEATURED Badge in Top-Left */}
                <div className="absolute top-5 left-5 z-20 px-3.5 py-1 bg-[#ff7824] text-white text-[11px] font-black uppercase tracking-wider rounded-full shadow-sm">
                  FEATURED
                </div>

                {/* Orange Sun Disc */}
                <div className="absolute top-12 left-14 sm:left-18 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#ff7824] z-0 shadow-sm" />

                {/* Fluffy Clouds */}
                {/* Cloud behind sun */}
                <div className="absolute top-22 left-8 flex items-center opacity-90 z-0">
                  <div className="w-12 h-12 rounded-full bg-white" />
                  <div className="w-16 h-16 rounded-full bg-white -ml-6 -mt-2" />
                  <div className="w-10 h-10 rounded-full bg-white -ml-4" />
                </div>

                {/* Cloud under airplane */}
                <div className="absolute top-6 right-16 sm:right-20 flex items-center opacity-95 z-0">
                  <div className="w-14 h-14 rounded-full bg-white" />
                  <div className="w-20 h-20 rounded-full bg-white -ml-7 -mt-2" />
                  <div className="w-14 h-14 rounded-full bg-white -ml-6" />
                </div>

                {/* Small right cloud */}
                <div className="absolute top-16 right-6 flex items-center opacity-85 z-0">
                  <div className="w-8 h-8 rounded-full bg-white" />
                  <div className="w-12 h-12 rounded-full bg-white -ml-4 -mt-1" />
                </div>

                {/* Flying Cargo Jet in Upper Sky */}
                <div className="absolute top-9 right-12 sm:right-16 z-10 transform -rotate-[4deg] group-hover:translate-x-1.5 transition-transform duration-300">
                  <svg viewBox="0 0 180 75" className="w-36 sm:w-44 h-auto drop-shadow-md" fill="none">
                    <path
                      d="M 15 38 C 15 38, 32 22, 90 20 C 148 18, 170 27, 170 38 C 170 40, 148 41, 90 40 C 32 39, 15 38, 15 38 Z"
                      fill="#FFFFFF"
                    />
                    <path
                      d="M 15 38 C 15 38, 32 40, 90 40 C 148 41, 170 38, 170 38 C 170 46, 148 51, 90 48 C 32 46, 15 38, 15 38 Z"
                      fill="#FF7824"
                    />
                    <path d="M 158 29 L 165 33 L 158 35 Z" fill="#0B1E46" />
                    <circle cx="146" cy="31" r="1.6" fill="#0B1E46" />
                    <circle cx="140" cy="31" r="1.6" fill="#0B1E46" />
                    <circle cx="134" cy="31" r="1.6" fill="#0B1E46" />
                    <circle cx="128" cy="31" r="1.6" fill="#0B1E46" />
                    <circle cx="122" cy="31" r="1.6" fill="#0B1E46" />
                    <circle cx="116" cy="31" r="1.6" fill="#0B1E46" />
                    <text x="64" y="33" fill="#0B1E46" fontSize="8" fontWeight="900" fontFamily="sans-serif">
                      EasyFly Cargo
                    </text>
                    <path d="M 82 37 L 120 62 L 108 64 L 74 41 Z" fill="#FF7824" />
                    <path d="M 82 37 L 114 13 L 122 14 L 90 35 Z" fill="#E1EAFA" />
                    <path d="M 88 41 L 102 50 L 96 51 L 84 43 Z" fill="#1C58CA" />
                    <path d="M 28 36 L 12 10 L 26 10 L 40 35 Z" fill="#FF7824" />
                  </svg>
                </div>

                {/* Ocean Vessel with Stacked Containers & Ocean Waves at Bottom */}
                <div className="w-full relative z-10 flex flex-col items-center">
                  {/* Container Vessel Graphic */}
                  <div className="w-full max-w-[340px] sm:max-w-[380px] -mb-2.5 sm:-mb-3.5 px-4 translate-y-1 sm:translate-y-1.5">
                    <svg viewBox="0 0 240 100" className="w-full h-auto drop-shadow-md" fill="none">
                      {/* Ship Hull */}
                      <path d="M 25 60 L 40 85 L 195 85 L 215 60 Z" fill="#0d244f" />
                      <rect x="38" y="80" width="160" height="5" fill="#ff7824" />

                      {/* Bridge / Deckhouse (White on Right) */}
                      <rect x="155" y="35" width="28" height="25" fill="#ffffff" rx="1" />
                      <rect x="160" y="42" width="18" height="4" fill="#1d64e8" />
                      <rect x="163" y="27" width="12" height="8" fill="#ffffff" rx="1" />
                      <line x1="175" y1="18" x2="175" y2="27" stroke="#0d244f" strokeWidth="1.5" />
                      <rect x="164" y="22" width="6" height="5" fill="#ff7824" />

                      {/* Stacked Containers */}
                      {/* Tier 1 (Top) */}
                      <rect x="35" y="28" width="24" height="10" fill="#ff7824" rx="0.5" />
                      <rect x="61" y="28" width="24" height="10" fill="#ff7824" rx="0.5" />
                      <rect x="87" y="28" width="24" height="10" fill="#ff7824" rx="0.5" />

                      {/* Tier 2 (Middle) */}
                      <rect x="25" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />
                      <rect x="43" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />
                      <rect x="61" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />
                      <rect x="79" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />
                      <rect x="97" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />
                      <rect x="115" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />
                      <rect x="133" y="40" width="16" height="10" fill="#2563eb" rx="0.5" />

                      {/* Tier 3 (Bottom on Deck) */}
                      <rect x="26" y="52" width="18" height="8" fill="#ff7824" rx="0.5" />
                      <rect x="46" y="52" width="18" height="8" fill="#ff7824" rx="0.5" />
                      <rect x="66" y="52" width="18" height="8" fill="#ff7824" rx="0.5" />
                      <rect x="86" y="52" width="18" height="8" fill="#ff7824" rx="0.5" />
                      <rect x="106" y="52" width="18" height="8" fill="#ff7824" rx="0.5" />
                      <rect x="126" y="52" width="18" height="8" fill="#ff7824" rx="0.5" />
                    </svg>
                  </div>

                  {/* Multi-Layered Scalloped Ocean Wave Bands */}
                  <div className="w-full bg-[#185ed0] pt-1">
                    {/* Upper Wave Line */}
                    <svg viewBox="0 0 320 18" className="w-full h-4 sm:h-5 block" fill="none">
                      <path
                        d="M 0 8 Q 20 2 40 8 Q 60 14 80 8 Q 100 2 120 8 Q 140 14 160 8 Q 180 2 200 8 Q 220 14 240 8 Q 260 2 280 8 Q 300 14 320 8"
                        stroke="#93c5fd"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>

                    {/* Lower Deep Ocean Band with Waves */}
                    <div className="bg-[#144eb0] py-1">
                      <svg viewBox="0 0 320 18" className="w-full h-4 sm:h-5 block" fill="none">
                        <path
                          d="M 0 8 Q 20 2 40 8 Q 60 14 80 8 Q 100 2 120 8 Q 140 14 160 8 Q 180 2 200 8 Q 220 14 240 8 Q 260 2 280 8 Q 300 14 320 8"
                          stroke="#60a5fa"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Featured Content matching Image 2 */}
              <div className="lg:w-[50%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-left bg-white">
                <div>
                  {/* Eyebrow Pill */}
                  <div className="inline-block px-3 py-1 rounded-full bg-[#ffeedd] text-[#ff7824] text-[11px] font-black uppercase tracking-wider mb-3.5">
                    OCEAN & AIR
                  </div>

                  {/* Heading in Dark Navy #072460 */}
                  <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-black text-[#072460] tracking-tight leading-[1.18] group-hover:text-[#ff7824] transition-colors">
                    <Link href={`/blog/${FEATURED_POST.slug}`}>
                      Ocean vs air in 2026: <br className="hidden sm:inline" />
                      choosing the right mode <br className="hidden sm:inline" />
                      for your cargo
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#52647c] mt-3 font-normal leading-relaxed">
                    Rates, transit times and carbon footprint compared, plus a simple
                    framework for deciding.
                  </p>
                </div>

                {/* Author & Action Row */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AuthorAvatar avatarId={FEATURED_POST.author?.avatarId} />
                    <div>
                      <span className="font-black text-[#072460] text-sm block leading-none">
                        {FEATURED_POST.author?.name}
                      </span>
                      <span className="text-[11px] text-[#8ea2be] block mt-1">
                        {FEATURED_POST.date} · {FEATURED_POST.readTime}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${FEATURED_POST.slug}`}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-[#ff9944] to-[#ff7824] hover:from-[#ff8822] hover:to-[#ea6a1a] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(255,120,36,0.45)] transition-transform transform hover:scale-105 cursor-pointer"
                    aria-label="Read article"
                  >
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. MAIN 2-COLUMN SECTION (6 Article Cards & Right Sidebar Widgets)        */}
        {/* ========================================================================= */}
        <section className="py-10 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 8 Cols: Articles Grid (2 cols x 3 rows) */}
              <div className="lg:col-span-8 space-y-8">
                {filteredPosts.length === 0 ? (
                  <div className="p-12 text-center bg-slate-50 rounded-[28px] border border-slate-100">
                    <p className="text-[#072460] font-bold text-lg">
                      No articles found matching &quot;{searchQuery}&quot;
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("All posts");
                      }}
                      className="mt-4 px-6 py-2 bg-[#ff7824] text-white rounded-full text-xs font-bold"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
                    {filteredPosts.map((post) => (
                      <article
                        key={post.id}
                        className="group bg-white rounded-[28px] sm:rounded-[32px] border border-[#edf3fc] overflow-hidden shadow-[0_12px_35px_rgba(7,36,98,0.06)] hover:shadow-[0_22px_55px_rgba(7,36,98,0.12)] hover:border-orange-200 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          {/* Visual Banner */}
                          <CardVisual type={post.visualType} />

                          {/* Content Details */}
                          <div className="p-6 sm:p-7 text-left">
                            <span className="inline-block px-3 py-1 rounded-full bg-[#ffeedd] text-[#ff7824] text-[11px] font-black uppercase tracking-wider mb-3">
                              {post.category}
                            </span>

                            <h3 className="text-lg sm:text-[20px] font-black text-[#072460] group-hover:text-[#ff7824] transition-colors leading-[1.25]">
                              <Link href={`/blog/${post.slug}`}>
                                {post.title}
                              </Link>
                            </h3>

                            <p className="text-xs sm:text-[13.5px] text-[#52647c] mt-2.5 font-normal leading-relaxed line-clamp-2">
                              {post.snippet}
                            </p>
                          </div>
                        </div>

                        {/* Card Footer with Author Avatar */}
                        <div className="px-6 sm:px-7 pb-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-[#8ea2be]">
                          <div className="flex items-center gap-2.5">
                            <AuthorAvatar avatarId={post.author?.avatarId} />
                            <span className="font-bold text-[#072460]">
                              {post.author?.name}
                            </span>
                          </div>
                          <span>
                            {post.date} · {post.readTime.replace(" read", "")}
                          </span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}

                {/* Pagination (Larger Size, Shifted Right & Further Down) */}
                <div className="pt-20 sm:pt-24 pb-6 flex items-center justify-center translate-x-12 sm:translate-x-28 gap-3 sm:gap-3.5 flex-wrap">
                  <button
                    type="button"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#ff7824] text-white flex items-center justify-center font-black text-sm sm:text-base shadow-md cursor-pointer hover:scale-105 transition-transform"
                  >
                    1
                  </button>
                  <button
                    type="button"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#f0f4f9] hover:bg-[#e4ecf7] text-[#072460] font-black text-sm sm:text-base transition-colors cursor-pointer hover:scale-105"
                  >
                    2
                  </button>
                  <button
                    type="button"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#f0f4f9] hover:bg-[#e4ecf7] text-[#072460] font-black text-sm sm:text-base transition-colors cursor-pointer hover:scale-105"
                  >
                    3
                  </button>
                  <span className="text-[#8ea2be] px-1.5 font-black text-base select-none">…</span>
                  <button
                    type="button"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#f0f4f9] hover:bg-[#e4ecf7] text-[#072460] font-black text-sm sm:text-base transition-colors cursor-pointer hover:scale-105"
                  >
                    9
                  </button>
                  <button
                    type="button"
                    className="px-7 py-3 sm:px-8 sm:py-3.5 rounded-full bg-[#072460] hover:bg-[#0a2f7c] text-white font-black text-sm sm:text-base flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer ml-1.5 shadow-md"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4.5 h-4.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* Right 4 Cols: Sidebar Widgets */}
              <div className="lg:col-span-4 space-y-5 sm:space-y-5.5 text-left">
                {/* Widget 1: Categories (Exact Match of Image 2) */}
                <div className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 border border-[#eef3fb] shadow-[0_12px_35px_rgba(7,36,98,0.06)]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-[#072460] tracking-tight">
                      Categories
                    </h3>
                    <div className="w-8 h-1 bg-[#ff7824] rounded-full mt-1.5 mb-5" />
                  </div>
                  <div className="space-y-3.5">
                    {BLOG_CATEGORIES.filter((c) => c.name !== "All posts").map(
                      (cat) => (
                        <button
                          key={cat.name}
                          onClick={() => setSelectedCategory(cat.name)}
                          className="w-full flex items-center justify-between py-0.5 text-sm sm:text-[15px] text-[#072460] font-black hover:text-[#ff7824] transition-colors cursor-pointer group"
                        >
                          <span className="tracking-tight group-hover:translate-x-0.5 transition-transform">
                            {cat.name}
                          </span>
                          <span className="px-3 py-0.5 rounded-full bg-[#e8f1fd] text-[#1864f4] text-xs font-black">
                            {cat.count}
                          </span>
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Widget 2: Popular reads (Exact Match of Image 1) */}
                <div className="bg-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-7 border border-[#eef3fb] shadow-[0_12px_35px_rgba(7,36,98,0.06)]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-[#072460] tracking-tight">
                      Popular reads
                    </h3>
                    <div className="w-8 h-1 bg-[#ff7824] rounded-full mt-1.5 mb-6" />
                  </div>
                  <div className="space-y-6">
                    {POPULAR_READS.map((item, idx) => (
                      <Link
                        key={idx}
                        href={`/blog/${item.slug}`}
                        className="flex items-start gap-4 group cursor-pointer"
                      >
                        <div
                          className={`w-12 h-12 rounded-[16px] font-black text-base flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                            item.num === "01"
                              ? "bg-[#ff7824] text-white shadow-xs"
                              : "bg-[#e8f1fd] text-[#1864f4]"
                          }`}
                        >
                          {item.num}
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-[15px] font-extrabold text-[#072460] group-hover:text-[#ff7824] transition-colors leading-snug">
                            {item.title}
                          </h4>
                          <span className="text-xs sm:text-[13px] text-[#8ea2be] block mt-1.5 font-medium">
                            {item.date}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Widget 3: Newsletter (Freight insights, weekly - Exact Match of Image 2) */}
                <div
                  className="rounded-[30px] sm:rounded-[34px] p-7 sm:p-8 text-white shadow-[0_16px_40px_rgba(7,36,98,0.18)] relative overflow-hidden text-left"
                  style={{
                    background:
                      "linear-gradient(135deg, #072460 0%, #0c3588 38%, #1452c4 75%, #1864f4 100%)",
                  }}
                >
                  {/* Decorative Semicircles (Lightened + Brand Orange Accent) */}
                  {/* Top-Right lighter translucent semicircle */}
                  <div className="absolute -top-14 -right-14 w-56 h-56 rounded-full bg-white/[0.08] pointer-events-none z-0" />
                  {/* Bottom-Left brand orange subtle semicircle */}
                  <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-[#ff7824]/20 pointer-events-none z-0" />

                  <div className="relative z-10">
                    {/* Circular Orange Mail Badge */}
                    <div className="w-14 h-14 rounded-full bg-[#ff7824] text-white flex items-center justify-center mb-5 shadow-[0_4px_16px_rgba(255,120,36,0.35)]">
                      <Mail className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    {/* Headline with 'weekly.' in orange */}
                    <h3 className="text-2xl sm:text-[26px] font-black tracking-tight leading-[1.15]">
                      <span>Freight insights,</span>
                      <span className="block text-[#ff7824] mt-0.5">weekly.</span>
                    </h3>

                    {/* Subtitle */}
                    <p className="text-sm text-blue-100/90 mt-3 font-normal leading-relaxed">
                      Rate alerts, guides and industry news. <br />
                      Straight to your inbox.
                    </p>

                    {/* Form with Rounded-Full Pill Input & Orange Button */}
                    <form onSubmit={handleNewsletterSubmit} className="mt-6 space-y-3.5">
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="Your email address"
                        className="w-full px-5 py-3.5 bg-white text-[#072460] text-sm font-medium rounded-full placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-[#ff7824]"
                      />
                      <button
                        type="submit"
                        className="w-full py-3.5 bg-gradient-to-r from-[#ff9238] to-[#ff7824] hover:from-[#ff8524] hover:to-[#ea6a1a] text-white font-bold text-sm rounded-full flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(255,120,36,0.45)] transition-all transform hover:scale-[1.02] cursor-pointer"
                      >
                        {subscribed ? (
                          <span>Subscribed! ✓</span>
                        ) : (
                          <>
                            <span>Subscribe</span>
                            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                </div>

                {/* Widget 4: Popular tags (Exact Match - Decreased Height) */}
                <div className="bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 border border-[#eef3fb] shadow-[0_10px_30px_rgba(7,36,98,0.06)]">
                  <div>
                    <h3 className="text-lg sm:text-[19px] font-black text-[#072460] tracking-tight leading-none">
                      Popular tags
                    </h3>
                    <div className="w-8 h-1 bg-[#ff7824] rounded-full mt-1.5 mb-3.5" />
                  </div>
                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {POPULAR_TAGS.map((tag, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-[#e8f1fd] hover:bg-[#ff7824] hover:text-white text-[#1864f4] text-xs sm:text-[13px] font-bold tracking-tight transition-all transform hover:scale-[1.03] cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Widget 5: Need a quote? (Canonical Brand Orange Linear Gradient) */}
                <div
                  className="rounded-[24px] sm:rounded-[28px] p-5 sm:p-5.5 text-white shadow-[0_14px_36px_rgba(255,120,36,0.32)] relative overflow-hidden text-left min-h-[145px] sm:min-h-[155px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #ff9944 0%, #ff882b 38%, #ff781d 75%, #ff8022 100%)",
                  }}
                >
                  {/* Decorative Top-Right Light Translucent Semicircle Dome */}
                  <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/[0.14] pointer-events-none z-0" />

                  <div className="relative z-10 max-w-[190px]">
                    <h3 className="text-xl sm:text-[23px] font-black tracking-tight leading-tight">
                      Need a quote?
                    </h3>
                    <p className="text-[11.5px] sm:text-xs text-white/95 mt-0.5 font-medium">
                      Reply within 1 hour.
                    </p>

                    <div className="mt-3">
                      <Link
                        href="/#quote-section"
                        className="inline-block px-5 py-2 bg-white hover:bg-slate-50 text-[#072460] font-black rounded-full text-xs shadow-[0_6px_16px_rgba(0,0,0,0.14)] transition-all transform hover:scale-105 cursor-pointer"
                      >
                        Get started
                      </Link>
                    </div>
                  </div>

                  {/* Truck Illustration positioned at bottom right */}
                  <div className="absolute right-0 sm:right-1 -bottom-1 w-[165px] sm:w-[195px] pointer-events-none z-10">
                    <svg viewBox="0 0 200 80" className="w-full h-auto drop-shadow-md" fill="none">
                      {/* Cargo Box White Top */}
                      <path d="M 10 8 L 136 8 L 136 18 L 10 44 Z" fill="#FFFFFF" />
                      {/* Angled Orange Stripe */}
                      <path d="M 10 44 L 136 18 L 136 24 L 10 50 Z" fill="#ff7824" />
                      {/* Blue Container Body */}
                      <path d="M 10 50 L 136 24 L 136 60 L 10 60 Z" fill="#2563eb" />
                      {/* Light Blue Circle Emblem on Container */}
                      <circle cx="98" cy="48" r="14" fill="#60a5fa" opacity="0.8" />

                      {/* Orange Cab */}
                      <path d="M 136 24 L 158 24 C 166 24 174 30 178 38 L 184 48 L 184 60 L 136 60 Z" fill="#ff7824" />
                      {/* Cab Window */}
                      <path d="M 144 28 L 160 28 C 164 28 168 31 170 35 L 174 42 L 144 42 Z" fill="#bfdbfe" />
                      {/* Yellow Headlight */}
                      <circle cx="180" cy="54" r="2.5" fill="#fde047" />

                      {/* Black Underchassis */}
                      <rect x="10" y="60" width="174" height="4" fill="#0b1e46" rx="1" />

                      {/* Wheels */}
                      {/* Rear Wheel 1 */}
                      <circle cx="38" cy="65" r="9" fill="#0b1e46" />
                      <circle cx="38" cy="65" r="4" fill="#64748b" />
                      <circle cx="38" cy="65" r="2" fill="#ffffff" />
                      {/* Rear Wheel 2 */}
                      <circle cx="62" cy="65" r="9" fill="#0b1e46" />
                      <circle cx="62" cy="65" r="4" fill="#64748b" />
                      <circle cx="62" cy="65" r="2" fill="#ffffff" />
                      {/* Front Wheel */}
                      <circle cx="160" cy="65" r="9" fill="#0b1e46" />
                      <circle cx="160" cy="65" r="4" fill="#64748b" />
                      <circle cx="160" cy="65" r="2" fill="#ffffff" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. CTA BANNER ("Got a question? We love a good one.")                     */}
        {/* ========================================================================= */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-[0_16px_45px_rgba(255,120,36,0.38),0_6px_18px_rgba(235,91,18,0.20)] text-left bg-gradient-to-r from-[#ff9944] via-[#ff882b] to-[#ff781d]">
              {/* Top-Right Decorative Dot Matrix Grid */}
              <div className="absolute top-6 right-8 sm:right-12 grid grid-cols-7 gap-3 opacity-25 pointer-events-none">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                ))}
              </div>

              {/* Decorative Semicircles */}
              <div className="absolute -top-16 -left-16 w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-white/[0.08] pointer-events-none" />
              <div className="absolute -bottom-20 right-0 sm:-right-4 w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-white/[0.09] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left 7 Cols: Heading, Subtitle & Buttons */}
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-white tracking-tight leading-[1.15]">
                    Got a question? We love a good one.
                  </h3>
                  <p className="text-white/95 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                    Ask our freight team anything, from customs codes to container sizes.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-3">
                    <Link
                      href="/#quote-section"
                      className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-white hover:bg-slate-50 text-[#072460] font-black rounded-full text-xs sm:text-sm shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Get a Free Quote</span>
                      <ArrowRight className="w-4 h-4 text-[#ff7824] stroke-[2.5]" />
                    </Link>

                    <a
                      href={`tel:${TOP_BAR_DATA.supportPhone.replace(/[^0-9+]/g, "")}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-white/80 hover:border-white hover:bg-white/10 text-white font-bold rounded-full text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <span>Call {TOP_BAR_DATA.supportPhone}</span>
                    </a>
                  </div>
                </div>

                {/* Right 5 Cols: Canonical Hero Truck Visual on Lengthened White Dashed Road */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end select-none self-end pt-6 lg:pt-8 translate-y-3 sm:translate-y-5 lg:translate-y-7 -mb-2 lg:-mb-4">
                  <div className="w-64 sm:w-80 relative">
                    <svg
                      viewBox="0 0 190 76"
                      className="w-full h-auto drop-shadow-md overflow-visible"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Trailer Box Body */}
                      <rect x="5" y="6" width="122" height="46" fill="#FFFFFF" rx="4" />
                      <rect x="7" y="8" width="118" height="42" fill="#F8FAFC" />

                      {/* Lower Blue Banner Stripe */}
                      <rect x="5" y="32" width="122" height="20" fill="#1C58CA" rx="0" />

                      {/* Diagonal Orange Accent Stripe */}
                      <path d="M5 38 L38 6 L50 6 L17 38 Z" fill="#ff7824" />

                      {/* Branding text on trailer */}
                      <text
                        x="18"
                        y="24"
                        fill="#072460"
                        fontSize="12"
                        fontWeight="900"
                        fontFamily="sans-serif"
                        letterSpacing="-0.3"
                      >
                        EasyFly
                      </text>
                      <text
                        x="18"
                        y="30"
                        fill="#ff7824"
                        fontSize="5"
                        fontWeight="800"
                        fontFamily="sans-serif"
                        letterSpacing="0.8"
                      >
                        LOGISTICS
                      </text>

                      {/* Subtle Circular Highlight on Blue Base */}
                      <circle cx="95" cy="42" r="14" fill="#3b82f6" opacity="0.35" />

                      {/* Cabin in Vibrant Orange */}
                      <path
                        d="M127 16 L156 16 C163 16 170 21 174 29 L178 38 L178 52 L127 52 Z"
                        fill="#ff7824"
                      />

                      {/* Windshield Window */}
                      <path
                        d="M137 20 L156 20 C160 20 164 23 166 27 L168 32 L137 32 Z"
                        fill="#dbeafe"
                      />

                      {/* Headlight & Bumper */}
                      <rect x="174" y="40" width="4" height="6" fill="#FEF08A" rx="1" />
                      <rect x="170" y="47" width="9" height="5" fill="#334155" rx="1" />

                      {/* Wheels Base Support */}
                      <rect x="5" y="52" width="173" height="4" fill="#072460" rx="2" />

                      {/* Wheels */}
                      <circle cx="32" cy="56" r="10" fill="#072460" />
                      <circle cx="32" cy="56" r="4.5" fill="#FFFFFF" />

                      <circle cx="56" cy="56" r="10" fill="#072460" />
                      <circle cx="56" cy="56" r="4.5" fill="#FFFFFF" />

                      <circle cx="152" cy="56" r="10" fill="#072460" />
                      <circle cx="152" cy="56" r="4.5" fill="#FFFFFF" />

                      {/* Lengthened & Thinner White Dashed Road Line */}
                      <line
                        x1="-90"
                        y1="70"
                        x2="280"
                        y2="70"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeDasharray="10 7"
                        strokeLinecap="round"
                        opacity="0.95"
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
