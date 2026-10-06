"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { MAIN_NAV_ITEMS, TOP_BAR_DATA } from "@/lib/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { HeaderTrackerTrigger } from "@/components/layout/HeaderTrackerTrigger";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Support Bar */}
      <div className="bg-[#0a2456] text-white text-xs py-2 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#FF7824]" />
              <span className="text-white">{TOP_BAR_DATA.supportAvailability}</span>
              <a
                href={`tel:${TOP_BAR_DATA.supportPhone.replace(/[^0-9+]/g, "")}`}
                className="font-medium text-white hover:underline transition-colors"
              >
                {TOP_BAR_DATA.supportPhone}
              </a>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#FF7824]" />
              <a
                href={`mailto:${TOP_BAR_DATA.supportEmail}`}
                className="text-white hover:underline transition-colors"
              >
                {TOP_BAR_DATA.supportEmail}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <HeaderTrackerTrigger label={TOP_BAR_DATA.trackActionLabel} />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Logo */}
          <Logo variant="dark" />

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors relative py-1 focus:outline-none focus-visible:text-[#FF7824] ${
                    isActive ? "text-[#FF7824]" : "text-[#0E2F6F] hover:text-[#FF7824]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF7824] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#quote-section"
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 btn-orange-glow font-extrabold text-sm group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Mobile Navigation Drawer Trigger */}
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
