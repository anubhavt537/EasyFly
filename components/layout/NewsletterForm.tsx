"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setEmail("");
    }, 600);
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-2 text-emerald-400 text-xs py-2 bg-emerald-950/40 border border-emerald-500/30 rounded-full px-4">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>Subscribed! Check your inbox for updates.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-white rounded-full p-1 pl-4 flex items-center shadow-lg transition-all focus-within:ring-2 focus-within:ring-[#FF7824]">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Email address for freight news"
          className="w-full bg-transparent text-[14px] sm:text-[14.5px] text-[#071a40] placeholder:text-[#8ea4c2] focus:outline-none pr-2 font-normal"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label="Subscribe to newsletter"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FF7824] hover:bg-[#ff893d] flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50 transition-transform hover:scale-105 shadow-md"
        >
          {loading ? (
            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
          )}
        </button>
      </div>
    </form>
  );
}
