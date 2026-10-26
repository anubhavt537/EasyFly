"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Phone, Mail, ArrowRight, Lock, User as UserIcon, LogOut } from "lucide-react";
import { MAIN_NAV_ITEMS, TOP_BAR_DATA } from "@/lib/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { HeaderTrackerTrigger } from "@/components/layout/HeaderTrackerTrigger";
import { useAuth } from "@/lib/context/AuthContext";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, openAuthModal, logout } = useAuth();

  const handleQuoteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal("login", "Please sign in or register to get your freight quote.", () => {
        const quoteEl = document.getElementById("quote-section");
        if (quoteEl) {
          quoteEl.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push("/#quote-section");
        }
      });
    } else {
      const quoteEl = document.getElementById("quote-section");
      if (quoteEl) {
        quoteEl.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push("/#quote-section");
      }
    }
  };

  const handleDashboardClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      openAuthModal(
        "login",
        "Please sign in or register to access the Client Dashboard.",
        () => {
          router.push("/dashboard");
        }
      );
    }
  };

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

              const isDashboard = item.href === "/dashboard";

              if (isDashboard && !user) {
                return (
                  <button
                    key={item.label}
                    onClick={handleDashboardClick}
                    className={`text-sm font-semibold transition-colors relative py-1 focus:outline-none flex items-center gap-1 cursor-pointer ${
                      isActive ? "text-[#FF7824]" : "text-[#0E2F6F] hover:text-[#FF7824]"
                    }`}
                    title="Sign in required to open Dashboard"
                  >
                    <span>{item.label}</span>
                    <Lock className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-500" />
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={isDashboard ? handleDashboardClick : undefined}
                  className={`text-sm font-semibold transition-colors relative py-1 focus:outline-none focus-visible:text-[#FF7824] ${
                    isActive ? "text-[#FF7824]" : "text-[#0E2F6F] hover:text-[#FF7824]"
                  }`}
                >
                  <span className="flex items-center gap-1">
                    {item.label}
                    {isDashboard && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    )}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF7824] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button & Auth Status */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden sm:flex items-center gap-2.5">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 text-xs font-bold text-[#0a1633] border border-slate-200 transition-colors"
                >
                  <div className="w-5 h-5 rounded-full bg-[#0a1633] text-white flex items-center justify-center text-[10px]">
                    {user.name.charAt(0)}
                  </div>
                  <span className="max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
                </Link>

                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("login", "Sign in to access your client account")}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#0E2F6F] hover:text-[#FF7824] transition-colors cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleQuoteClick}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 btn-orange-glow font-extrabold text-sm group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Mobile Navigation Drawer Trigger */}
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
