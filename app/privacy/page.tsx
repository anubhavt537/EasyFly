import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | EasyFly Logistics",
  description: "Privacy policy and data governance practices at EasyFly Logistics.",
};

export default function PrivacyPage() {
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
          <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-sm text-slate-500">Effective Date: October 1, 2026</p>
          <p>
            EasyFly Logistics (&ldquo;EasyFly&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy
            and is committed to protecting your corporate and commercial freight data.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-6">1. Information We Collect</h2>
          <p>
            We collect cargo waybill details, commercial invoices, contact emails, phone numbers,
            and customs documentation necessary to arrange multi-modal freight transport.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-6">2. Telematics & Telemetry</h2>
          <p>
            GPS coordinates, container temperature loggers, and tamper detection data are recorded
            in real time to fulfill our contractual safety and chain-of-custody obligations.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
