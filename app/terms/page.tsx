import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | EasyFly Logistics",
  description: "Standard terms of service and bill of lading conditions for EasyFly Logistics.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-orange-600 font-semibold mb-6 not-prose"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service</h1>
          <p className="text-sm text-slate-500">Effective Date: October 1, 2026</p>
          <p>
            These Standard Trading Conditions govern all freight forwarding, air charter, ocean carriage,
            customs brokerage, and warehousing transactions handled by EasyFly Logistics.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-6">1. Quotations and Charges</h2>
          <p>
            All quotations are valid for 30 calendar days unless specified otherwise in writing.
            Standard quotations include fuel surcharges, security screening fees, and primary handling.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-6">2. Shipper Warranties</h2>
          <p>
            The shipper warrants that all consignments are correctly packaged, marked, and declared in
            strict compliance with IATA Dangerous Goods Regulations and IMO International Maritime Dangerous Goods Code.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
