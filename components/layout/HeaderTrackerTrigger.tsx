"use client";

import { useState } from "react";
import { Package, Search } from "lucide-react";
import { ShipmentTrackerModal } from "@/components/tracking/ShipmentTrackerModal";

interface HeaderTrackerTriggerProps {
  label?: string;
  variant?: "topbar" | "button";
}

export function HeaderTrackerTrigger({
  label = "Track a shipment",
  variant = "topbar",
}: HeaderTrackerTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (variant === "button") {
    return (
      <>
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/90 bg-transparent hover:bg-white/10 text-white font-extrabold text-sm sm:text-base transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
        >
          <Search className="w-4 h-4 text-white" />
          {label}
        </button>
        <ShipmentTrackerModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
        />
      </>
    );
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs text-white hover:text-white/90 transition-colors group focus:outline-none focus:ring-1 focus:ring-[#FD7D20] rounded px-1.5 py-0.5"
      >
        <Package className="w-3.5 h-3.5 text-[#FD7D20] group-hover:scale-110 transition-transform" />
        <span>{label}</span>
      </button>
      <ShipmentTrackerModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
