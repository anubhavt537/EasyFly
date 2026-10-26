import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthPageForm } from "@/components/auth/AuthPageForm";
import {
  ShieldCheck,
  CheckCircle2,
  Users,
  Warehouse,
  FileCheck2,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Create Client Account | EasyFly Logistics",
  description:
    "Register for a free EasyFly shipper account to request quotes, manage multi-modal freight shipments, and access your client dashboard.",
};

export default function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Onboarding Benefits */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-[#ff7824] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NEW SHIPPER ONBOARDING</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0a1633] tracking-tight leading-[1.15]">
                Ship faster, track smarter, and eliminate logistics headaches.
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Join thousands of businesses moving cargo across air, ocean, rail, and road with full transparency and zero hidden surcharges.
              </p>

              {/* Perks grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-orange-100 text-[#ff7824] flex items-center justify-center font-bold">
                    <FileCheck2 className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-bold text-slate-800">
                    Instant Quote Generation
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Submit cargo requests and receive itemized estimates in under an hour.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                    <Warehouse className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-bold text-slate-800">
                    Consolidated Storage
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    30 days free cross-docking storage across our key regional hubs.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-bold text-slate-800">
                    Customs Pre-Clearance
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Automated HS code classification and expedited clearance filing.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <h2 className="text-sm font-bold text-slate-800">
                    Named Human Coordinator
                  </h2>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Direct phone extension and desk email for your account specialist.
                  </p>
                </div>
              </div>

              {/* Testimonial Quote */}
              <div className="p-4 rounded-2xl bg-[#0a1633] text-white space-y-2 border border-slate-800">
                <p className="text-xs sm:text-sm text-blue-100 italic leading-relaxed">
                  “EasyFly transformed our supply chain visibility. Registering took 2 minutes, and our first international shipment was booked within the morning.”
                </p>
                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="font-bold text-orange-400">Marcus Reid</span>
                  <span className="text-slate-400">Head of Supply Chain, Northwind Retail</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Register Card */}
            <div className="lg:col-span-6 max-w-lg mx-auto w-full">
              <Suspense
                fallback={
                  <div className="bg-white rounded-3xl p-12 text-center text-slate-500 shadow-xl">
                    Loading registration...
                  </div>
                }
              >
                <AuthPageForm initialMode="register" />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
