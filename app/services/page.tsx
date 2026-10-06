import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Services } from "@/components/services/Services";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Freight Services | EasyFly Logistics",
  description:
    "Explore EasyFly's comprehensive freight services: Air, Ocean, Road & Rail, Warehousing, Last-Mile Delivery, and Customs Brokerage.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-white">
        {/* Page Banner */}
        <section className="bg-[#0a1633] text-white py-16 sm:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 font-semibold mb-6 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Comprehensive Freight Services
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">
              End-to-end multi-modal logistics solutions engineered for velocity,
              traceability, and upfront pricing.
            </p>
          </div>
        </section>

        {/* Catalog of Services */}
        <Services />

        {/* Service Guarantee Banner */}
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    SLA Guarantees
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Industry leading 99.2% on-time delivery across all lanes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Transparent Tariffs
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Zero surprise demurrage or undocumented terminal fees.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">
                    Dedicated Desk
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Direct access to your assigned cargo controller 24/7.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
