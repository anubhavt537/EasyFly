"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  Phone,
  Mail,
  Package,
  Lock,
  User as UserIcon,
  LogOut,
} from "lucide-react";
import { MAIN_NAV_ITEMS, TOP_BAR_DATA } from "@/lib/data/navigation";
import { ShipmentTrackerModal } from "@/components/tracking/ShipmentTrackerModal";
import { Logo } from "@/components/ui/Logo";
import { useAuth } from "@/lib/context/AuthContext";

export function MobileNav() {
  const router = useRouter();
  const { user, openAuthModal, logout } = useAuth();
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

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href === "/dashboard" && !user) {
      e.preventDefault();
      setIsOpen(false);
      openAuthModal(
        "login",
        "Please sign in or register to access the Client Dashboard.",
        () => {
          router.push("/dashboard");
        }
      );
    } else {
      setIsOpen(false);
    }
  };

  const handleQuoteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if (!user) {
      openAuthModal("login", "Please sign in or register to request a quote.", () => {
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
              className="relative z-[99999] w-full bg-white shadow-2xl rounded-b-[28px] border-b border-slate-200 max-h-[88vh] overflow-y-auto animate-in slide-in-from-top duration-300 ease-out"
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
                {/* User Status Bar in Mobile Menu */}
                {user ? (
                  <div className="p-3.5 rounded-2xl bg-[#0a1633] text-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-sm">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <span className="text-sm font-bold block leading-tight">{user.name}</span>
                        <span className="text-[11px] text-blue-200">{user.email}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="p-2 text-slate-300 hover:text-red-300 hover:bg-white/10 rounded-lg transition-colors"
                      title="Log out"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        openAuthModal("login", "Sign in to access your client account");
                      }}
                      className="py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-bold text-[#0a1633] hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>Sign In</span>
                    </button>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        openAuthModal("register", "Create your client shipper account");
                      }}
                      className="py-2.5 px-3 rounded-xl bg-[#0a1633] text-white text-xs font-bold hover:bg-[#122452] transition-colors"
                    >
                      Register
                    </button>
                  </div>
                )}

                <nav className="flex flex-col space-y-1">
                  {MAIN_NAV_ITEMS.map((item) => {
                    const isDashboard = item.href === "/dashboard";
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleNavClick(item.href, e)}
                        className="px-4 py-3 rounded-xl text-base font-bold text-[#072460] hover:text-[#ff7824] hover:bg-orange-50/80 transition-colors flex items-center justify-between"
                      >
                        <span className="flex items-center gap-2">
                          {item.label}
                          {isDashboard && !user && (
                            <Lock className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400" />
                      </Link>
                    );
                  })}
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

                  <button
                    type="button"
                    onClick={handleQuoteClick}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 btn-orange-glow font-black text-sm cursor-pointer"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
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
