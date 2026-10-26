"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";

export function HeroQuoteTrigger() {
  const { user, openAuthModal } = useAuth();

  const handleClick = (e: React.MouseEvent) => {
    if (!user) {
      e.preventDefault();
      openAuthModal(
        "login",
        "Please sign in or create an account to get a free quote.",
        () => {
          const quoteEl = document.getElementById("quote-section");
          if (quoteEl) {
            quoteEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      );
    }
  };

  return (
    <a
      href="#quote-section"
      onClick={handleClick}
      className="relative inline-flex items-center gap-2.5 px-8 py-3.5 btn-orange-glow font-extrabold text-sm sm:text-base group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 cursor-pointer"
    >
      <span>Get a Free Quote</span>
      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </a>
  );
}
