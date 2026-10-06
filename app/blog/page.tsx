import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlogSection } from "@/components/sections/BlogSection";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights from the Freight Floor | EasyFly Logistics Blog",
  description:
    "Expert perspectives on air freight optimization, cold-chain temperature compliance, and customs tariff documentation.",
};

export default function BlogIndexPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-white">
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
              Insights from the Freight Floor
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">
              Practical guides, regulatory updates, and supply chain strategies
              from our international forwarding specialists.
            </p>
          </div>
        </section>

        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
