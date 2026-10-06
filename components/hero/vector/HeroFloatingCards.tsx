import React from "react";
import { Check, MapPin, BarChart3 } from "lucide-react";

export function TopRightCustomsCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-white text-slate-900 px-4 sm:px-5 py-3.5 rounded-[20px] shadow-[0_20px_45px_rgba(5,30,75,0.25)] border border-slate-100 flex items-center gap-3.5 z-20 backdrop-blur-sm transition-all hover:scale-105 ${className}`}
    >
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FD7D20] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(253,125,32,0.4)] shrink-0">
        <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />
      </div>
      <div className="text-left pr-1">
        <span className="text-xs sm:text-sm font-extrabold text-[#0E2F6F] block leading-tight">
          Customs cleared
        </span>
        <span className="text-[11px] sm:text-xs text-[#7380A4] font-semibold block mt-0.5">
          Just now
        </span>
      </div>
    </div>
  );
}

export function BottomLeftShipmentCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-white text-slate-900 p-4 sm:p-5 rounded-[20px] shadow-[0_20px_45px_rgba(5,30,75,0.25)] border border-slate-100 w-[230px] sm:w-[270px] z-20 backdrop-blur-sm transition-all hover:scale-105 ${className}`}
    >
      <div className="flex items-center gap-3.5">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FD7D20] text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_rgba(253,125,32,0.4)]">
          <MapPin className="w-5 h-5 fill-white text-[#FD7D20]" />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-sm sm:text-base font-black text-[#0E2F6F] block leading-tight tracking-tight">
            EF-20418
          </span>
          <span className="text-xs font-semibold text-[#7380A4] block mt-0.5 truncate">
            Rotterdam to Chicago
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div className="mt-3.5 relative w-full h-2 sm:h-2.5 bg-[#E1EAFA] rounded-full overflow-hidden">
        <div className="absolute left-0 top-0 h-full bg-[#FD7D20] rounded-full w-[65%]" />
      </div>

      {/* Footer Status & ETA */}
      <div className="mt-2.5 flex items-center justify-between text-xs font-bold">
        <span className="text-[#1C58CA] font-extrabold">In transit</span>
        <span className="text-[#7380A4] font-semibold">ETA 2 days</span>
      </div>
    </div>
  );
}

export function BottomRightOnTimeCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-white text-slate-900 p-3.5 sm:p-4.5 rounded-[20px] shadow-[0_20px_45px_rgba(5,30,75,0.25)] border border-slate-100 flex items-center gap-3.5 sm:gap-4 z-20 backdrop-blur-sm transition-all hover:scale-105 ${className}`}
    >
      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#1C58CA] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(28,88,202,0.4)] shrink-0">
        <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
      </div>
      <div className="pr-1 text-left">
        <div className="text-xl sm:text-3xl font-black text-[#0E2F6F] leading-none tracking-tight">
          99.2%
        </div>
        <div className="text-xs font-semibold text-[#7380A4] mt-1">
          on-time delivery
        </div>
      </div>
    </div>
  );
}
