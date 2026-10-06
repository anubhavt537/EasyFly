import React from "react";
import { FEATURED_TESTIMONIAL } from "@/lib/data/testimonials";
import { Star } from "lucide-react";

export function Testimonial() {
  return (
    <section className="py-10 sm:py-14 bg-[#ebf2ff]/60 relative overflow-hidden">
      {/* Decorative Semicircles as per Image 2 & Image 3 */}
      {/* Left Semicircle Arcs */}
      <div className="absolute -bottom-24 -left-28 w-[380px] h-[380px] rounded-full bg-[#dbeafe]/70 pointer-events-none" />
      <div className="absolute -bottom-12 -left-16 w-[260px] h-[260px] rounded-full bg-[#e8f1ff] pointer-events-none" />

      {/* Right Soft Peach Glow Shape */}
      <div className="absolute -top-20 -right-20 w-[340px] h-[340px] rounded-full bg-[#fde8d7]/45 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Floating White Testimonial Card */}
        <div className="bg-white rounded-[32px] sm:rounded-[40px] p-7 sm:p-10 md:p-12 shadow-xl shadow-blue-950/[0.04] border border-white max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-7 md:gap-10">
            {/* Left Column: Customer Avatar (Exact illustration as per 2nd Image) */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#ebf2ff] flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Dark Navy Shoulders / Suit */}
                <path d="M 16 96 C 16 62, 84 62, 84 96 Z" fill="#071b42" />

                {/* Orange Tie / Collar Accent */}
                <polygon points="47,66 53,66 50,84" fill="#ff7824" />

                {/* Neck */}
                <rect x="44.5" y="58" width="11" height="8" rx="0.5" fill="#df9f76" />

                {/* Head */}
                <circle cx="50" cy="46" r="16.5" fill="#df9f76" />

                {/* Brown Hair */}
                <path
                  d="M 33.5 46 C 33.5 28, 66.5 28, 66.5 46 C 63 32, 57 30, 50 30 C 43 30, 37 32, 33.5 46 Z"
                  fill="#3d2314"
                />

                {/* Eyes */}
                <circle cx="45" cy="47" r="2.2" fill="#071b42" />
                <circle cx="55" cy="47" r="2.2" fill="#071b42" />

                {/* Smile */}
                <path
                  d="M 45.5 51.5 Q 50 54.5 54.5 51.5"
                  stroke="#071b42"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>

            {/* Right Column: Quote, Author & Rating */}
            <div className="flex-1 flex flex-col justify-between">
              {/* Quote Mark & Text */}
              <div className="relative">
                {/* Soft Peach Quotation Mark */}
                <svg
                  className="w-7 h-7 sm:w-8 sm:h-8 text-[#fed7aa] fill-current mb-2"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                {/* Quote Text */}
                <blockquote className="text-lg sm:text-xl md:text-[22px] font-bold text-[#0a1931] leading-relaxed tracking-tight">
                  {FEATURED_TESTIMONIAL.quote}
                </blockquote>
              </div>

              {/* Author Info and Rating/Pagination */}
              <div className="mt-6 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Author Name and Role */}
                <div>
                  <h4 className="text-base sm:text-lg font-black text-[#0a1931]">
                    {FEATURED_TESTIMONIAL.author}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                    {FEATURED_TESTIMONIAL.role}, {FEATURED_TESTIMONIAL.company}
                  </p>
                </div>

                {/* 5 Orange Stars & Carousel Dots */}
                <div className="flex flex-col sm:items-end gap-2.5">
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#ff7824] text-[#ff7824]"
                      />
                    ))}
                  </div>

                  {/* Carousel Pagination Dots */}
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff7824]" />
                    <span className="w-2 h-2 rounded-full bg-[#cbd5e1]" />
                    <span className="w-2 h-2 rounded-full bg-[#cbd5e1]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
