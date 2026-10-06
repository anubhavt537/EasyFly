import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { ArrowLeft, Phone, Mail, MapPin, Clock } from "lucide-react";
import { TOP_BAR_DATA } from "@/lib/data/navigation";

export const metadata: Metadata = {
  title: "Contact Us | EasyFly Logistics 24/7 Freight Support",
  description:
    "Get in touch with EasyFly Logistics. 24/7 direct phone support, worldwide gateway contacts, and rapid freight dispatch desk.",
};

export default function ContactPage() {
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
              Get in Touch with EasyFly
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">
              Real people who pick up the phone. Direct access to our 24/7 global
              freight desk and customs specialists.
            </p>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Global Operations Desk
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Have an urgent booking, customs inquiry, or consignment
                  exception? Contact our coordinators anytime.
                </p>

                <div className="pt-2 space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-slate-700">
                    <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">
                        24/7 Dispatch Hotline
                      </span>
                      <a
                        href={`tel:${TOP_BAR_DATA.supportPhone.replace(/[^0-9+]/g, "")}`}
                        className="font-bold text-slate-900 hover:text-orange-600 transition-colors"
                      >
                        {TOP_BAR_DATA.supportPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-700">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">
                        Direct Email Inquiries
                      </span>
                      <a
                        href={`mailto:${TOP_BAR_DATA.supportEmail}`}
                        className="font-bold text-slate-900 hover:text-orange-600 transition-colors"
                      >
                        {TOP_BAR_DATA.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-700">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">
                        Global Headquarters
                      </span>
                      <span className="font-bold text-slate-900">
                        100 Skyline Avenue, Suite 400
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SLA guarantee notice */}
              <div className="p-5 rounded-2xl bg-[#0a1633] text-white space-y-2">
                <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>SLA Commitment</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  All quote requests and inbound cargo messages receive an
                  assigned account officer within 60 minutes, guaranteed.
                </p>
              </div>
            </div>

            {/* Direct Quote Request Form */}
            <div className="lg:col-span-7">
              <QuoteForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
