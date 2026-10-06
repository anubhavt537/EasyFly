import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrackPageClient } from "@/components/tracking/TrackPageClient";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Track Shipment | EasyFly Logistics Telematics",
  description:
    "Track your international air, ocean, and road freight consignments live with automated satellite telematics and milestone alerts.",
};

export default function TrackPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-slate-50">
        {/* Banner */}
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
              Track Your Shipment Live
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">
              Real-time milestone visibility, customs clearance verification,
              and estimated time of arrival across all transit corridors.
            </p>
          </div>
        </section>

        {/* Tracker Area */}
        <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrackPageClient />
        </section>
      </main>
      <Footer />
    </div>
  );
}
