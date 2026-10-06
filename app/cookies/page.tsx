import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy | EasyFly Logistics",
  description: "Cookie policy and telemetry preferences for EasyFly Logistics.",
};

export default function CookiesPage() {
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
          <h1 className="text-3xl font-extrabold text-slate-900">Cookie Policy</h1>
          <p className="text-sm text-slate-500">Effective Date: October 1, 2026</p>
          <p>
            This Cookie Policy explains how EasyFly Logistics uses cookies and similar technologies
            to recognize you when you visit our freight portal.
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-6">Essential Cookies</h2>
          <p>
            These cookies are strictly required to provide you with basic portal functionality,
            such as authenticating your tracking sessions and securing your quotation forms.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
