import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthPageForm } from "@/components/auth/AuthPageForm";
import {
  ShieldCheck,
  Plane,
  Clock,
  Sparkles,
  CheckCircle2,
  Package,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Client Portal Login | EasyFly Logistics",
  description:
    "Log in to your EasyFly client account to request freight quotes, track live cargo telematics, and manage your shipments.",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: EasyFly Value Highlights & Social Proof */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-[#ff7824] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CLIENT LOGISTICS PORTAL</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0a1633] tracking-tight leading-[1.15]">
                Manage every freight mode from one central console.
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Sign in to unlock guaranteed quote requests, real-time multi-leg milestone tracking, and your dedicated freight team.
              </p>

              {/* Value list */}
              <div className="space-y-3.5 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/10 text-[#ff7824] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-800">
                      Guaranteed Upfront Pricing
                    </h2>
                    <p className="text-xs text-slate-500">
                      Get itemized air, ocean, and ground freight quotes within 60 minutes.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-800">
                      Satellite & Telematics Cargo Tracking
                    </h2>
                    <p className="text-xs text-slate-500">
                      View container temperatures, transit milestone timestamps, and GPS checkpoints.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-800">
                      Dedicated Account Coordinator
                    </h2>
                    <p className="text-xs text-slate-500">
                      Direct phone and email contact with a human logistics coordinator.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mini Stats Banner */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0a1633] text-white flex items-center justify-center font-bold">
                    <Package className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <span className="text-lg font-black text-slate-900 block leading-tight">
                      850k+ Tons
                    </span>
                    <span className="text-xs text-slate-500">Moved Globally This Year</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                  <Clock className="w-3.5 h-3.5" />
                  <span>99.2% On-time</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Login Card */}
            <div className="lg:col-span-6 max-w-lg mx-auto w-full">
              <Suspense
                fallback={
                  <div className="bg-white rounded-3xl p-12 text-center text-slate-500 shadow-xl">
                    Loading portal...
                  </div>
                }
              >
                <AuthPageForm initialMode="login" />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
