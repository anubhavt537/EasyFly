"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X, ArrowRight, Phone, Mail, Package } from "lucide-react";
import { MAIN_NAV_ITEMS, TOP_BAR_DATA } from "@/lib/data/navigation";
import { ShipmentTrackerModal } from "@/components/tracking/ShipmentTrackerModal";
import { Logo } from "@/components/ui/Logo";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const menuDrawer =
    isOpen && mounted && typeof document !== "undefined"
      ? createPortal(
          <div className="fixed inset-0 z-[99998] flex flex-col justify-start">
            {/* Dark Backdrop */}
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200 z-[99998]"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Container Sliding Down from Top */}
            <div
              className="relative z-[99999] w-full bg-white shadow-2xl rounded-b-[28px] border-b border-slate-200 max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-300 ease-out"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header inside Top-Down Drawer */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/80">
                <Logo variant="dark" />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-200/70 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <div className="p-5 space-y-4">
                <nav className="flex flex-col space-y-1">
                  {MAIN_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 rounded-xl text-base font-bold text-[#072460] hover:text-[#ff7824] hover:bg-orange-50/80 transition-colors flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  ))}
                </nav>

                {/* Quick Action Buttons */}
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setTrackerOpen(true);
                    }}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl border border-slate-200 text-[#072460] font-bold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <Package className="w-4 h-4 text-[#ff7824]" />
                    <span>Track a Shipment</span>
                  </button>
                  <Link
                    href="/#quote-section"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 btn-orange-glow font-black text-sm"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Support Information Footer */}
                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#52647c]">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#ff7824]" />
                    <a
                      href={`tel:${TOP_BAR_DATA.supportPhone.replace(/[^0-9+]/g, "")}`}
                      className="hover:underline font-semibold"
                    >
                      {TOP_BAR_DATA.supportPhone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#ff7824]" />
                    <a
                      href={`mailto:${TOP_BAR_DATA.supportEmail}`}
                      className="hover:underline font-semibold"
                    >
                      {TOP_BAR_DATA.supportEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {menuDrawer}

      {/* Tracker Modal */}
      <ShipmentTrackerModal
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
      />
    </div>
  );
}
