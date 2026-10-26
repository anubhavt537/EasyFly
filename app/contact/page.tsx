"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  User,
  Building,
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  MessageSquare,
  ShieldCheck,
  Send,
  Sparkles,
  Smartphone,
  Plane,
  Truck,
  Globe,
  HelpCircle,
} from "lucide-react";
import { TOP_BAR_DATA } from "@/lib/data/navigation";
import { useAuth } from "@/lib/context/AuthContext";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();

  // Contact Form State
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("");
  const [shipmentType, setShipmentType] = useState("");
  const [shippingFrom, setShippingFrom] = useState("");
  const [shippingTo, setShippingTo] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Sync user profile data if available
  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.name);
      if (!workEmail) setWorkEmail(user.email);
      if (!company && user.company) setCompany(user.company);
      if (!phone && user.phone) setPhone(user.phone);
    }
  }, [user]);

  // Sync parameters passed from the quote card
  useEffect(() => {
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");
    const serviceParam = searchParams.get("service");
    const weightParam = searchParams.get("weight");

    if (fromParam) setShippingFrom(fromParam);
    if (toParam) setShippingTo(toParam);

    if (serviceParam) {
      const lower = serviceParam.toLowerCase();
      if (lower.includes("air")) {
        setService("Air Freight Priority");
      } else if (lower.includes("ocean")) {
        setService("Ocean Freight (FCL/LCL)");
      } else if (lower.includes("road") || lower.includes("rail")) {
        setService("Road & Rail Transport");
      } else if (lower.includes("cold")) {
        setService("Cold Chain Logistics");
      } else if (lower.includes("warehouse")) {
        setService("Warehousing & 3PL");
      } else if (lower.includes("customs")) {
        setService("Customs Clearance");
      } else {
        setService("Air Freight Priority");
      }
    }

    if (fromParam || toParam || weightParam) {
      const weightText = weightParam ? ` (Weight: ${weightParam})` : "";
      const routeText =
        fromParam && toParam
          ? `for shipment from ${fromParam} to ${toParam}`
          : fromParam
          ? `for shipment from ${fromParam}`
          : "";

      setMessage(
        `Hi EasyFly Team, I received an upfront quote estimate ${routeText}${weightText} via ${
          serviceParam || "freight"
        }. To know more further, please reach out to finalize booking details.`
      );
    }
  }, [searchParams]);

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Active Global Hub
  const [activeHub, setActiveHub] = useState("chicago");

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName || !workEmail || !message || !agreed) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  }

  const FAQ_ITEMS = [
    {
      q: "How fast will I get a quote?",
      a: "Most quotes arrive within one business hour. For complex or multi-leg shipments we’ll confirm a timeline as soon as we acknowledge your request.",
    },
    {
      q: "Do you ship internationally?",
      a: "Yes, we coordinate cross-border air, ocean, and multimodal freight across 150+ countries with full door-to-door customs clearance and proactive milestone tracking.",
    },
    {
      q: "Can I track my shipment in real time?",
      a: "Every shipment includes 24/7 telematics tracking, milestone alerts, and live GPS temperature/location updates accessible directly from our web tracker.",
    },
    {
      q: "Do you offer cargo insurance?",
      a: "Yes, comprehensive all-risk cargo insurance is available at instant booking rates covering door-to-door transit value for peace of mind.",
    },
    {
      q: "What documents do I need for customs?",
      a: "Typically a Commercial Invoice, Packing List, and Bill of Lading / Air Waybill. Our customs desk assists with all specific regional permits and compliance certificates.",
    },
  ];

  const HUBS = [
    {
      id: "chicago",
      name: "Chicago",
      tag: "GLOBAL HQ",
      address: "100 Skyline Ave, Suite 400",
      x: 280,
      y: 330,
    },
    {
      id: "rotterdam",
      name: "Rotterdam",
      tag: "EMEA HUB",
      address: "Waalhaven Zuidzijde 21",
      x: 620,
      y: 310,
    },
    {
      id: "dubai",
      name: "Dubai",
      tag: "MIDDLE EAST HUB",
      address: "Jebel Ali Free Zone, Bldg 7",
      x: 790,
      y: 390,
    },
    {
      id: "singapore",
      name: "Singapore",
      tag: "APAC HUB",
      address: "18 Harbour Drive, #05-02",
      x: 940,
      y: 470,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-800">
      <Header />

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* 1. HERO SECTION (Blue Gradient with Friendly Avatar & Chat Bubbles)       */}
        {/* ========================================================================= */}
        <section
          className="text-white pt-2 sm:pt-3 lg:pt-4 pb-6 sm:pb-8 lg:pb-10 relative overflow-hidden select-none"
          style={{
            background:
              "linear-gradient(90deg, #072562 0%, #0d388e 35%, #134db8 65%, #185ecf 100%)",
          }}
        >
          {/* Top-Right Dot Matrix Grid (15 columns x 6 rows = 90 dots) */}
          <div
            className="absolute top-6 sm:top-8 lg:top-10 right-4 sm:right-8 lg:right-14 grid gap-2 sm:gap-2.5 opacity-20 pointer-events-none z-0"
            style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
          >
            {Array.from({ length: 90 }).map((_, i) => (
              <div key={i} className="w-1 h-1 rounded-full bg-white" />
            ))}
          </div>

          {/* Semicircle on Left */}
          <div className="absolute -bottom-28 sm:-bottom-36 lg:-bottom-40 left-0 sm:-left-2 lg:-left-4 w-[260px] sm:w-[320px] h-[260px] sm:h-[320px] rounded-full bg-[#ff7824]/[0.08] border border-[#ff7824]/10 pointer-events-none z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left Column: Heading & Breadcrumb */}
              <div className="lg:col-span-7 space-y-3 text-left">
                {/* Eyebrow Breadcrumb Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0a2768]/90 border border-white/15 text-xs font-black tracking-widest uppercase">
                  <span className="text-[#ffa04d]">HOME</span>
                  <span className="text-white/40">/</span>
                  <span className="text-[#ffa04d]">CONTACT US</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight text-white leading-[1.1]">
                  Let’s get your cargo
                  <br />
                  <span className="text-white">moving</span>
                </h1>

                {/* Subtitle */}
                <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed max-w-lg font-normal pt-0.5">
                  Tell us what you’re shipping and where it’s going. A real
                  person will reply within one business hour.
                </p>
              </div>

              {/* Right Column: Friendly Support Agent Visual with Speech Bubbles (Exact Pixel-by-Pixel from Reference Image 2) */}
              <div className="lg:col-span-5 flex items-center justify-center relative">
                <div className="relative w-[300px] sm:w-[360px] lg:w-[400px] h-[280px] sm:h-[340px] lg:h-[360px] flex items-center justify-center">
                  {/* Concentric Circle Lines centered on Avatar */}
                  <div className="absolute inset-0 m-auto w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] lg:w-[350px] lg:h-[350px] rounded-full border border-white/30 bg-white/[0.06] pointer-events-none" />
                  <div className="absolute inset-0 m-auto w-[350px] h-[350px] sm:w-[420px] sm:h-[420px] lg:w-[450px] lg:h-[450px] rounded-full border border-white/15 pointer-events-none" />
                  <div className="absolute inset-0 m-auto w-[430px] h-[430px] sm:w-[510px] sm:h-[510px] lg:w-[550px] lg:h-[550px] rounded-full border border-white/10 pointer-events-none" />
                  <div className="absolute inset-0 m-auto w-[510px] h-[510px] sm:w-[600px] sm:h-[600px] lg:w-[650px] lg:h-[650px] rounded-full border border-white/[0.05] pointer-events-none" />

                  {/* Top-Left Floating Chat Bubble: "Hi! Need a quote?" */}
                  <div className="absolute top-3 sm:top-5 -left-3 sm:-left-7 lg:-left-9 bg-white text-[#072460] font-black text-xs sm:text-[14px] px-4.5 sm:px-5.5 py-2.5 sm:py-3 rounded-[20px] sm:rounded-[24px] shadow-[0_16px_36px_rgba(0,0,0,0.22)] z-20 flex items-center filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                    <span>Hi! Need a quote?</span>
                    <svg className="absolute -bottom-2 left-6 w-4 h-4 text-white fill-current" viewBox="0 0 16 16">
                      <path d="M 0 0 L 16 0 L 0 16 Z" />
                    </svg>
                  </div>

                  {/* Top-Right Orange Floating Squircle Badge (Mobile Phone Icon) */}
                  <div className="absolute top-6 sm:top-8 lg:top-10 right-11 sm:right-11 lg:right-14 w-13 h-13 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] rounded-[16px] sm:rounded-[22px] bg-[#ff7824] text-white flex items-center justify-center shadow-[0_16px_36px_rgba(0,0,0,0.3)] z-20">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 lg:w-8.5 lg:h-8.5 fill-none stroke-current stroke-[2.4]">
                      <rect x="5" y="2" width="14" height="20" rx="3.5" />
                      <line x1="10" y1="18" x2="14" y2="18" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Bottom-Left Blue Floating Squircle Badge (Mail Icon) */}
                  <div className="absolute bottom-4 sm:bottom-6 -left-2 sm:-left-5 lg:-left-7 w-13 h-13 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] rounded-[16px] sm:rounded-[22px] bg-[#2677f5] text-white flex items-center justify-center shadow-[0_16px_36px_rgba(0,0,0,0.3)] z-20">
                    <Mail className="w-6 h-6 sm:w-8 sm:h-8 lg:w-8.5 lg:h-8.5 stroke-[2.4]" />
                  </div>

                  {/* Central Avatar Illustration (#ebf2ff Backdrop with Friendly Officer matching Image 2) */}
                  <div className="w-[190px] h-[190px] sm:w-[230px] sm:h-[230px] lg:w-[250px] lg:h-[250px] rounded-full bg-[#ebf2ff] shadow-[0_20px_50px_rgba(0,0,0,0.25)] flex items-center justify-center overflow-hidden relative z-10">
                    <svg
                      viewBox="0 0 160 160"
                      className="w-full h-full"
                      fill="none"
                    >
                      {/* Hair extending behind head and shoulders */}
                      <path
                        d="M 36 78 C 36 30, 124 30, 124 78 L 128 114 C 128 114, 114 116, 114 82 C 104 56, 56 56, 46 82 C 46 116, 32 114, 32 114 Z"
                        fill="#3d2b22"
                      />

                      {/* Headset Dark Headband across Top */}
                      <path
                        d="M 38 68 C 38 28, 122 28, 122 68"
                        stroke="#142546"
                        strokeWidth="8"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* Neck */}
                      <rect x="72" y="96" width="16" height="20" fill="#f8d1b2" />

                      {/* Shoulders / Bright Orange Torso */}
                      <path
                        d="M 8 160 C 8 98, 152 98, 152 160 Z"
                        fill="#ff7824"
                      />

                      {/* Open Neckline Cutout in Shirt */}
                      <rect x="72" y="96" width="16" height="20" fill="#f8d1b2" />

                      {/* Head / Face (Smooth & Clean matching Image 2) */}
                      <ellipse
                        cx="80"
                        cy="74"
                        rx="35"
                        ry="36"
                        fill="#f8d1b2"
                      />

                      {/* Friendly Dark Circle Eyes */}
                      <circle
                        cx="65"
                        cy="73"
                        r="3.6"
                        fill="#102244"
                      />
                      <circle
                        cx="95"
                        cy="73"
                        r="3.6"
                        fill="#102244"
                      />

                      {/* Warm Curved Smile */}
                      <path
                        d="M 68 86 Q 80 96 92 86"
                        stroke="#102244"
                        strokeWidth="3.6"
                        strokeLinecap="round"
                        fill="none"
                      />

                      {/* Headset Orange Earcups */}
                      <rect
                        x="30"
                        y="58"
                        width="13"
                        height="25"
                        rx="6.5"
                        fill="#ff7824"
                      />
                      <rect
                        x="117"
                        y="58"
                        width="13"
                        height="25"
                        rx="6.5"
                        fill="#ff7824"
                      />

                      {/* Mic Boom Curving from Right Ear around to Mouth */}
                      <path
                        d="M 123 76 Q 118 102 88 98"
                        stroke="#ff7824"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <circle cx="88" cy="98" r="4.5" fill="#ff7824" />
                    </svg>
                  </div>

                  {/* Bottom-Right Floating Orange Chat Bubble: "Sure, where to?" */}
                  <div className="absolute bottom-11 sm:bottom-14 lg:bottom-16 right-0 sm:-right-2 lg:-right-3 bg-[#ff7824] text-white font-bold text-xs sm:text-[14px] px-5 sm:px-6 py-3 sm:py-3.5 rounded-[20px] sm:rounded-[24px] shadow-[0_16px_36px_rgba(0,0,0,0.3)] z-20 flex items-center filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.22)]">
                    <span>Sure, where to?</span>
                    <svg className="absolute -bottom-2 right-6 w-4 h-4 text-[#ff7824] fill-current" viewBox="0 0 16 16">
                      <path d="M 0 0 L 16 0 L 16 16 Z" />
                    </svg>
                  </div>

                  {/* Bottom Response Time Pill (White pill with orange dot overlapping bottom of avatar) */}
                  <div className="absolute bottom-6 sm:bottom-8 lg:bottom-9 left-14 sm:left-20 lg:left-24 bg-white text-[#072460] border border-slate-100/90 text-[11px] sm:text-xs font-bold px-4 py-1.5 sm:py-2 rounded-full shadow-[0_12px_28px_rgba(0,0,0,0.18)] z-30 flex items-center gap-2 whitespace-nowrap select-none">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff7824] shrink-0" />
                    <span>Avg. reply 12 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Perfectly Equal Sized Waves (Equal Peaks & Equal Dips) at Bottom */}
          <svg
            className="absolute -bottom-[2px] left-0 right-0 w-full h-14 sm:h-18 lg:h-22 pointer-events-none z-10"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M 0 80 C 100 80, 140 20, 240 20 C 340 20, 380 80, 480 80 C 580 80, 620 20, 720 20 C 820 20, 860 80, 960 80 C 1060 80, 1100 20, 1200 20 C 1300 20, 1340 80, 1440 80 L 1440 102 L 0 102 Z"
              fill="#FFFFFF"
            />
          </svg>
        </section>

        {/* ========================================================================= */}
        {/* 2. CONTACT FORM & SUPPORT CARDS GRID                                      */}
        {/* ========================================================================= */}
        <section className="py-14 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Comprehensive Contact Form */}
              <div className="lg:col-span-7">
                <div
                  id="contact-form"
                  className="bg-white rounded-[28px] sm:rounded-[34px] shadow-[0_30px_70px_rgba(0,0,0,0.28)] border border-[#e2ecf9] p-6 sm:p-9 relative overflow-hidden"
                >
                  {/* Top Orange Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-2 bg-[#ff7824]" />

                  {/* Eyebrow Pill */}
                  <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#ffeedd] text-[#ff7824] text-[11px] font-black tracking-wider uppercase mb-3">
                    CONTACT FORM
                  </div>

                  {/* Heading & Subtitle */}
                  <h2 className="text-2xl sm:text-[30px] font-black text-[#072460] tracking-tight mb-1.5">
                    Send us a message
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#64748b] mb-6 font-normal">
                    Fields marked with a star are required. We’ll take it from
                    here.
                  </p>

                  {/* Quote parameters loaded alert banner */}
                  {(Boolean(searchParams.get("from")) || Boolean(searchParams.get("to"))) && (
                    <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50 to-blue-50 border border-orange-200 text-xs text-[#072460] flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-300">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#ff7824] text-white flex items-center justify-center shrink-0 shadow-sm shadow-orange-500/30">
                          <Clock className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-extrabold text-[#072460] block leading-tight">
                            Quote Inquiry Parameters Transferred
                          </span>
                          <span className="text-[11px] text-slate-600 mt-0.5 block">
                            Route: <strong>{shippingFrom || searchParams.get("from")}</strong> → <strong>{shippingTo || searchParams.get("to")}</strong>
                            {searchParams.get("service") ? ` • ${searchParams.get("service")}` : ""}
                            {" — "}
                            Our sales team will reach out to you within 30 mins.
                          </span>
                        </div>
                      </div>
                      <span className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-orange-100 text-[#ff7824] font-black text-[10px] uppercase tracking-wider shrink-0">
                        30-Min SLA
                      </span>
                    </div>
                  )}

                  {submitted ? (
                    <div className="p-8 rounded-2xl bg-[#effaf3] border border-emerald-200 text-center space-y-4 animate-in fade-in">
                      <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                        <Check className="w-8 h-8 stroke-[3]" />
                      </div>
                      <h3 className="text-2xl font-black text-[#072460]">
                        Message received!
                      </h3>
                      <p className="text-sm text-[#52647c] max-w-md mx-auto">
                        Thank you, {fullName}. Our sales team will reach out to you within 30 mins at {workEmail} regarding your freight inquiry.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFullName("");
                          setWorkEmail("");
                          setService("");
                          setShipmentType("");
                          setMessage("");
                        }}
                        className="px-6 py-2.5 bg-[#072460] text-white text-xs font-bold rounded-full hover:bg-[#0a2f7c] transition-colors cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4 sm:space-y-4.5">
                      {/* Row 1: Full Name & Work Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Full name *
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] fill-current absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                            </svg>
                            <input
                              type="text"
                              required
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder="Jane Cooper"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Work email *
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] fill-current absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                            </svg>
                            <input
                              type="email"
                              required
                              value={workEmail}
                              onChange={(e) => setWorkEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 2: Phone number & Company */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Phone number
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] stroke-current stroke-[2.2] fill-none absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <rect x="5" y="2" width="14" height="20" rx="3" />
                              <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="2.5" strokeLinecap="round" />
                            </svg>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+1 (555) 000-0000"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Company
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] fill-current absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2V9zm0 4h-2v2h2v-2z" />
                            </svg>
                            <input
                              type="text"
                              value={company}
                              onChange={(e) => setCompany(e.target.value)}
                              placeholder="Your company name"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 3: Service needed & Shipment type */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Service needed *
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] fill-current absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M20 7l-8-4-8 4 8 4 8-4zm-8 6l-8-4v6l8 4 8-4v-6l-8 4z" />
                            </svg>
                            <select
                              value={service}
                              onChange={(e) => setService(e.target.value)}
                              className={`w-full pl-10 pr-10 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent appearance-none transition-all cursor-pointer ${service ? "text-[#072460]" : "text-[#8ea2be]"
                                }`}
                            >
                              <option value="" disabled>
                                Select a service
                              </option>
                              <option value="Air Freight Priority">
                                Air Freight Priority
                              </option>
                              <option value="Ocean Freight (FCL/LCL)">
                                Ocean Freight (FCL/LCL)
                              </option>
                              <option value="Road & Rail Transport">
                                Road & Rail Transport
                              </option>
                              <option value="Cold Chain Logistics">
                                Cold Chain Logistics
                              </option>
                              <option value="Warehousing & 3PL">
                                Warehousing & 3PL
                              </option>
                              <option value="Customs Clearance">
                                Customs Clearance
                              </option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#2677f5] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none stroke-[2.5]" />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Shipment type
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] stroke-current stroke-[2.2] fill-none absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                            </svg>
                            <select
                              value={shipmentType}
                              onChange={(e) => setShipmentType(e.target.value)}
                              className={`w-full pl-10 pr-10 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent appearance-none transition-all cursor-pointer ${shipmentType ? "text-[#072460]" : "text-[#8ea2be]"
                                }`}
                            >
                              <option value="" disabled>
                                Select a mode
                              </option>
                              <option value="Standard Cargo">
                                Standard Cargo
                              </option>
                              <option value="Perishable / Temperature Sensitive">
                                Perishable / Temperature Sensitive
                              </option>
                              <option value="Hazardous / Dangerous Goods">
                                Hazardous / Dangerous Goods
                              </option>
                              <option value="Oversized / Project Cargo">
                                Oversized / Project Cargo
                              </option>
                              <option value="High Value / Secure Freight">
                                High Value / Secure Freight
                              </option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-[#2677f5] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none stroke-[2.5]" />
                          </div>
                        </div>
                      </div>

                      {/* Row 4: Shipping from & Shipping to */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Shipping from
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] fill-current absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                            </svg>
                            <input
                              type="text"
                              value={shippingFrom}
                              onChange={(e) => setShippingFrom(e.target.value)}
                              placeholder="City, country"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#072460] block">
                            Shipping to
                          </label>
                          <div className="relative flex items-center">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#2677f5] fill-current absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                            </svg>
                            <input
                              type="text"
                              value={shippingTo}
                              onChange={(e) => setShippingTo(e.target.value)}
                              placeholder="City, country"
                              className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 5: How can we help? */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#072460] block">
                          How can we help? *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your cargo: what it is, weight, dimensions and timing.."
                          className="w-full px-4 py-3 bg-white border border-[#dce7f6] rounded-xl text-sm font-medium text-[#072460] placeholder:text-[#8ea2be] focus:outline-none focus:ring-2 focus:ring-[#2677f5] focus:border-transparent transition-all resize-y"
                        />
                      </div>

                      {/* Checkbox: Agreement */}
                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={agreed}
                          onClick={() => setAgreed(!agreed)}
                          className={`w-[22px] h-[22px] rounded-[6px] flex items-center justify-center transition-all cursor-pointer shrink-0 ${agreed
                              ? "bg-[#ff7824] text-white shadow-sm"
                              : "border-2 border-[#cbd5e1] bg-white hover:border-[#ff7824]/50"
                            }`}
                        >
                          {agreed && <Check className="w-3.5 h-3.5 stroke-[3] text-white" />}
                        </button>
                        <span
                          onClick={() => setAgreed(!agreed)}
                          className="text-[13px] sm:text-sm text-[#486581] cursor-pointer font-normal select-none leading-tight"
                        >
                          I agree to be contacted about my request. Read our Privacy Policy.
                        </span>
                      </div>

                      {/* Submit CTA Button */}
                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full py-4 px-8 btn-orange-glow font-bold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer transition-transform transform hover:-translate-y-0.5"
                        >
                          {submitting ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <span>Send my message</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>

                      {/* Encryption / Trust Notice */}
                      <div className="text-center pt-2">
                        <span className="text-[12px] text-[#475569] flex items-center justify-center gap-1.5 font-medium">
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#2677f5] fill-current">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                          </svg>
                          Your information is encrypted and never shared.
                        </span>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Right Column: Contact Cards & Live Support Widget */}
              <div className="lg:col-span-5 space-y-4 text-left">
                {/* 1. Call Us Card */}
                <div className="bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 border border-[#eef3fb] shadow-[0_20px_50px_rgba(7,36,98,0.16)] flex items-center gap-4 sm:gap-5 transition-shadow hover:shadow-[0_25px_60px_rgba(7,36,98,0.22)]">
                  <div className="w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-[18px] sm:rounded-[20px] bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <span className="text-[13px] font-bold text-[#ff7824] block mb-1 leading-none">
                      Call us
                    </span>
                    <a
                      href={`tel:${TOP_BAR_DATA.supportPhone.replace(/[^0-9+]/g, "")}`}
                      className="text-lg sm:text-[20px] font-black text-[#072460] hover:text-[#ff7824] transition-colors block leading-snug tracking-tight"
                    >
                      {TOP_BAR_DATA.supportPhone}
                    </a>
                    <span className="text-xs sm:text-[13px] text-[#64748b] block mt-1 font-normal">
                      Sales Mon–Fri, 8am–6pm CT
                    </span>
                  </div>
                </div>

                {/* 2. Email Us Card */}
                <div className="bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 border border-[#eef3fb] shadow-[0_20px_50px_rgba(7,36,98,0.16)] flex items-center gap-4 sm:gap-5 transition-shadow hover:shadow-[0_25px_60px_rgba(7,36,98,0.22)]">
                  <div className="w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-[18px] sm:rounded-[20px] bg-[#1a66ff] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <span className="text-[13px] font-bold text-[#1a66ff] block mb-1 leading-none">
                      Email us
                    </span>
                    <a
                      href={`mailto:${TOP_BAR_DATA.supportEmail}`}
                      className="text-lg sm:text-[20px] font-black text-[#072460] hover:text-[#1a66ff] transition-colors block leading-snug tracking-tight"
                    >
                      {TOP_BAR_DATA.supportEmail}
                    </a>
                    <a
                      href="mailto:quotes@easyflylogistics.com"
                      className="text-xs sm:text-[13px] text-[#64748b] hover:underline block mt-1 font-normal"
                    >
                      quotes@easyflylogistics.com
                    </a>
                  </div>
                </div>

                {/* 3. Visit our HQ Card */}
                <div className="bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 border border-[#eef3fb] shadow-[0_20px_50px_rgba(7,36,98,0.16)] flex items-center gap-4 sm:gap-5 transition-shadow hover:shadow-[0_25px_60px_rgba(7,36,98,0.22)]">
                  <div className="w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-[18px] sm:rounded-[20px] bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <span className="text-[13px] font-bold text-[#ff7824] block mb-1 leading-none">
                      Visit our HQ
                    </span>
                    <p className="text-lg sm:text-[20px] font-black text-[#072460] leading-snug tracking-tight">
                      100 Skyline Avenue, Suite 400
                    </p>
                    <span className="text-xs sm:text-[13px] text-[#64748b] block mt-1 font-normal">
                      Chicago, IL 60601, USA
                    </span>
                  </div>
                </div>

                {/* 4. Live Support Hero Card matching Image 2 */}
                <div className="bg-gradient-to-br from-[#082a68] via-[#0d449e] to-[#1d6ee8] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 text-white relative overflow-hidden shadow-[0_22px_55px_rgba(7,36,98,0.25)] border border-white/10">
                  {/* Top-Right Semicircle & Bottom-Left Warm Orange Semicircle */}
                  <div className="absolute -top-20 -right-20 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-white/[0.08] pointer-events-none" />
                  <div className="absolute -bottom-16 -left-16 w-52 h-52 rounded-full bg-[#ff7824]/20 border border-[#ff7824]/20 pointer-events-none" />
                  <div className="absolute bottom-4 left-6 w-36 h-12 rounded-full bg-[#ff7824]/30 blur-xl pointer-events-none" />

                  {/* Dot Matrix Pattern (Right Bottom under Avatar) */}
                  <div className="absolute bottom-5 right-12 sm:right-16 grid grid-cols-7 gap-2.5 sm:gap-3 pointer-events-none opacity-50 z-0">
                    {Array.from({ length: 28 }).map((_, i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#90b8f8]" />
                    ))}
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      {/* Eyebrow Pill with Orange Text */}
                      <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0a2760]/70 border border-white/10 text-[#ff842a] text-[11px] font-black tracking-wider uppercase mb-3 shadow-inner">
                        LIVE SUPPORT
                      </div>

                      <h3 className="text-xl sm:text-2xl lg:text-[27px] font-black tracking-tight leading-tight">
                        <span className="text-white block whitespace-nowrap">Talk to a human,</span>
                        <span className="text-[#ff7824] block mt-0.5">any time.</span>
                      </h3>

                      <p className="text-xs sm:text-[14px] text-[#cce0fc] mt-2.5 leading-snug font-normal">
                        Our support team is online 24<br className="hidden sm:inline" /> hours a day, 7 days a week.
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          const quoteSec = document.getElementById("quote-section");
                          if (quoteSec) {
                            quoteSec.scrollIntoView({ behavior: "smooth" });
                          } else {
                            window.location.href = "/#quote-section";
                          }
                        }}
                        className="mt-5 inline-flex items-center gap-2.5 px-6 py-3 btn-orange-glow font-bold text-xs sm:text-sm cursor-pointer"
                      >
                        <span>Start live chat</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Large Officer Avatar in White Circle with Online Status Indicator */}
                    <div className="relative shrink-0 w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40">
                      {/* White Circle Container */}
                      <div className="w-full h-full rounded-full bg-white overflow-hidden shadow-xl flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                          {/* White Background */}
                          <circle cx="50" cy="50" r="50" fill="#ffffff" />

                          {/* Orange Shirt / Torso */}
                          <path d="M 12 100 C 12 60, 88 60, 88 100 Z" fill="#ff7824" />

                          {/* Neck */}
                          <rect x="44" y="52" width="12" height="12" fill="#bd8653" rx="2" />

                          {/* Face */}
                          <ellipse cx="50" cy="46" rx="21" ry="24" fill="#bd8653" />

                          {/* Headband / Hair */}
                          <path d="M 29 42 C 29 25, 71 25, 71 42 Z" fill="#1b2a4a" />

                          {/* Eyes */}
                          <circle cx="42" cy="46" r="2.8" fill="#111827" />
                          <circle cx="58" cy="46" r="2.8" fill="#111827" />

                          {/* Smile */}
                          <path
                            d="M 43 54 Q 50 61 57 54"
                            stroke="#111827"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                          />

                          {/* Orange Headset Earcups */}
                          <rect x="23" y="40" width="7" height="14" rx="3.5" fill="#ff7824" />
                          <rect x="70" y="40" width="7" height="14" rx="3.5" fill="#ff7824" />

                          {/* Headset Mic Boom */}
                          <path
                            d="M 72 49 Q 74 61 63 61"
                            stroke="#ff7824"
                            strokeWidth="3"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </svg>
                      </div>

                      {/* Online Status Green Indicator */}
                      <div className="absolute bottom-2 right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#22c55e] border-[3.5px] border-white shadow-md flex items-center justify-center" />
                    </div>
                  </div>
                </div>

                {/* 5. Business Hours Card matching Image 2 (Ultra-Compact Height) */}
                <div className="bg-white rounded-[20px] sm:rounded-[24px] px-5 sm:px-6 py-3.5 sm:py-4 border border-[#eef3fb] shadow-[0_20px_50px_rgba(7,36,98,0.16)] transition-shadow hover:shadow-[0_25px_60px_rgba(7,36,98,0.22)]">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#ebf3ff] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#1864f4] stroke-[2.2]" />
                    </div>
                    <span className="text-sm sm:text-base font-black text-[#072460]">
                      Business hours
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs sm:text-[13px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#52647c] font-normal">Sales</span>
                      <span className="font-black text-[#072460]">
                        Mon–Fri, 8am–6pm CT
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#52647c] font-normal">Support</span>
                      <span className="font-black text-[#072460]">
                        24 hours, 7 days
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#52647c] font-normal">
                        Customs desk
                      </span>
                      <span className="font-black text-[#072460]">
                        Mon–Sat, 7am–8pm CT
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. GLOBAL OFFICES (Interactive Map & Regional Hubs)                       */}
        {/* ========================================================================= */}
        <section className="py-16 sm:py-24 bg-[#fbfdff] border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs font-black tracking-wider uppercase mb-3">
              GLOBAL OFFICES
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-5xl lg:text-[48px] font-black text-[#072460] tracking-tight leading-tight mt-1 mb-3">
              Local teams. Worldwide reach.
            </h2>

            <p className="text-base sm:text-lg text-[#52647c] max-w-2xl mx-auto mb-12 sm:mb-16 font-normal">
              Visit us, or let our regional hubs handle it on the ground.
            </p>

            {/* Main Interactive Map & Hubs Container */}
            <div className="bg-[#071f4a] rounded-[32px] p-6 sm:p-10 shadow-2xl border border-white/10 text-left relative overflow-hidden">
              {/* Top-Left Decorative Dot Matrix Grid */}
              <div className="absolute top-6 left-6 sm:left-8 grid grid-cols-6 gap-2.5 opacity-30 pointer-events-none z-0">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" />
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
                {/* Left 8 Cols: Interactive World Map with Route Connections */}
                <div className="lg:col-span-8 relative aspect-[1.8/1] sm:aspect-[2.1/1] w-full flex items-center justify-center select-none">
                  <svg
                    viewBox="90 225 1100 440"
                    className="w-full h-full overflow-visible"
                    fill="none"
                  >
                    <defs>
                      <pattern
                        id="contactDotGrid"
                        x="0"
                        y="0"
                        width="11"
                        height="11"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle cx="5.5" cy="5.5" r="3.3" fill="#245cae" />
                      </pattern>

                      <mask
                        id="contactContinentMask"
                        maskUnits="userSpaceOnUse"
                        x="90"
                        y="225"
                        width="1100"
                        height="440"
                      >
                        <rect
                          x="90"
                          y="225"
                          width="1100"
                          height="440"
                          fill="black"
                        />
                        <g fill="white">
                          <path d="M100,290 L180,285 L260,280 L330,282 L400,305 L440,310 L430,335 L405,350 L395,380 L370,395 L360,420 L345,440 L355,462 L335,448 L320,430 L300,440 L280,430 L262,408 L240,395 L222,380 L215,350 L180,320 L150,305 L100,300 Z" />
                          <path d="M400,255 L480,248 L555,250 L555,290 L520,300 L470,300 L430,305 L405,285 Z" />
                          <path d="M372,465 L420,462 L460,478 L500,515 L505,540 L480,575 L450,600 L430,625 L410,640 L395,640 L390,600 L380,570 L370,530 L368,490 Z" />
                          <path d="M598,322 L640,325 L645,350 L605,352 Z" />
                          <path d="M650,262 L705,258 L715,300 L675,310 Z" />
                          <path d="M588,370 L600,355 L650,355 L690,335 L740,330 L760,350 L765,380 L740,395 L700,395 L660,385 L640,400 L600,395 Z" />
                          <path d="M570,430 L590,400 L650,395 L700,400 L745,400 L760,420 L785,450 L765,480 L745,520 L730,570 L715,600 L690,610 L665,600 L655,560 L650,520 L620,500 L600,480 L570,470 Z" />
                          <path d="M748,540 L765,545 L760,590 L745,585 Z" />
                          <path d="M645,300 L720,290 L780,285 L880,268 L1000,268 L1060,290 L1170,293 L1170,302 L1085,320 L1060,350 L1040,380 L1010,400 L990,425 L960,445 L930,460 L900,455 L880,440 L860,450 L840,430 L800,440 L770,430 L760,400 L740,390 L745,350 L720,335 L700,330 L660,330 L645,310 Z" />
                          <path d="M730,400 L780,400 L800,440 L770,450 L745,430 Z" />
                          <path d="M800,430 L860,430 L880,455 L865,475 L850,455 L820,440 Z" />
                          <path d="M1075,340 L1095,330 L1100,360 L1080,370 Z" />
                          <path d="M890,460 L940,460 L965,510 L940,540 L910,500 Z" />
                          <path d="M960,540 L1020,520 L1090,530 L1100,600 L1060,630 L980,620 L960,570 Z" />
                        </g>
                      </mask>
                    </defs>

                    {/* Dotted Continents */}
                    <rect
                      x="90"
                      y="225"
                      width="1100"
                      height="440"
                      fill="url(#contactDotGrid)"
                      mask="url(#contactContinentMask)"
                    />

                    {/* Flight Routes (Connecting Hubs) */}
                    <g
                      stroke="#ff7824"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      fill="none"
                      opacity="0.75"
                    >
                      {/* Chicago to Rotterdam */}
                      <path d="M 330 350 Q 480 240 620 330" />
                      {/* Rotterdam to Dubai */}
                      <path d="M 620 330 Q 700 280 787 410" />
                      {/* Dubai to Singapore */}
                      <path d="M 787 410 Q 860 360 939 494" />
                      {/* Singapore to Sydney */}
                      <path d="M 939 494 Q 1020 450 1060 600" />
                      {/* Chicago to São Paulo */}
                      <path d="M 330 350 Q 380 470 450 580" />
                    </g>

                    {/* City Marker Pins on Map */}
                    {/* Chicago */}
                    <g
                      transform="translate(330, 350)"
                      className="cursor-pointer"
                      onClick={() => setActiveHub("chicago")}
                    >
                      <circle cx="0" cy="0" r="14" fill="#ff7824" opacity="0.25" className="animate-ping" />
                      <circle cx="0" cy="0" r="7" fill="#ff7824" stroke="white" strokeWidth="2" />
                      <text x="12" y="4" fill="white" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                        Chicago
                      </text>
                    </g>

                    {/* Rotterdam */}
                    <g
                      transform="translate(620, 330)"
                      className="cursor-pointer"
                      onClick={() => setActiveHub("rotterdam")}
                    >
                      <circle cx="0" cy="0" r="14" fill="#ff7824" opacity="0.25" className="animate-ping" />
                      <circle cx="0" cy="0" r="7" fill="#ff7824" stroke="white" strokeWidth="2" />
                      <text x="12" y="4" fill="white" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                        Rotterdam
                      </text>
                    </g>

                    {/* Dubai */}
                    <g
                      transform="translate(787, 410)"
                      className="cursor-pointer"
                      onClick={() => setActiveHub("dubai")}
                    >
                      <circle cx="0" cy="0" r="14" fill="#ff7824" opacity="0.25" className="animate-ping" />
                      <circle cx="0" cy="0" r="7" fill="#ff7824" stroke="white" strokeWidth="2" />
                      <text x="12" y="4" fill="white" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                        Dubai
                      </text>
                    </g>

                    {/* Singapore */}
                    <g
                      transform="translate(939, 494)"
                      className="cursor-pointer"
                      onClick={() => setActiveHub("singapore")}
                    >
                      <circle cx="0" cy="0" r="14" fill="#ff7824" opacity="0.25" className="animate-ping" />
                      <circle cx="0" cy="0" r="7" fill="#ff7824" stroke="white" strokeWidth="2" />
                      <text x="12" y="4" fill="white" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                        Singapore
                      </text>
                    </g>

                    {/* Sydney */}
                    <g transform="translate(1060, 600)">
                      <circle cx="0" cy="0" r="5" fill="#60a5fa" stroke="white" strokeWidth="1.5" />
                      <text x="10" y="3" fill="#93c5fd" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                        Sydney
                      </text>
                    </g>

                    {/* São Paulo */}
                    <g transform="translate(450, 580)">
                      <circle cx="0" cy="0" r="5" fill="#60a5fa" stroke="white" strokeWidth="1.5" />
                      <text x="10" y="3" fill="#93c5fd" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                        São Paulo
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Right 4 Cols: 4 Regional Hub Cards matching Image 1 */}
                <div className="lg:col-span-4 space-y-3.5">
                  {HUBS.map((hub) => {
                    const isActive = activeHub === hub.id;
                    return (
                      <div
                        key={hub.id}
                        onClick={() => setActiveHub(hub.id)}
                        className={`p-4 sm:p-4.5 rounded-[22px] border transition-all cursor-pointer flex items-center gap-4 ${isActive
                            ? "bg-[#163878]/80 border-[#3b67b0] shadow-xl"
                            : "bg-[#102754]/60 border-[#1f3f78]/60 hover:bg-[#14326b]/80"
                          }`}
                      >
                        {/* Circular Orange MapPin */}
                        <div className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#ff7824] text-white flex items-center justify-center shrink-0 shadow-md">
                          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <h4 className="font-black text-white text-lg sm:text-[19px] tracking-tight">
                              {hub.name}
                            </h4>
                            <span className="text-[10px] sm:text-[11px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-[#0a204a] text-[#ff842a] border border-[#ff842a]/15 shadow-inner">
                              {hub.tag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] text-[#93a9c7] mt-1 font-normal">
                            {hub.address}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. FAQ SECTION (Quick Answers Before You Ask)                             */}
        {/* ========================================================================= */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Column: Heading, Subtitle, Browse Button & EasyFly Truck */}
              <div className="lg:col-span-5 space-y-6 text-left">
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ffeedd] text-[#ff7824] text-xs font-black tracking-wider uppercase">
                  FAQ
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#072460] tracking-tight leading-tight">
                  Quick answers <br />
                  <span className="text-[#ff7824]">before you ask.</span>
                </h2>

                <p className="text-sm sm:text-base text-[#52647c] leading-relaxed max-w-md font-normal">
                  Can’t find what you need? Our team is one message away and
                  happy to help.
                </p>

                <div className="pt-2">
                  <Link
                    href="/help"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border-2 border-[#1864f4] bg-white text-[#1864f4] font-bold text-sm sm:text-base hover:bg-[#1864f4]/5 shadow-none transition-colors cursor-pointer"
                  >
                    <span>Browse help centre</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </Link>
                </div>

                {/* Delivery Truck Visual Graphic on Dashed Road matching Hero Truck and Image 1 */}
                <div className="pt-6 relative select-none max-w-[280px]">
                  <div className="relative">
                    <svg
                      viewBox="0 0 190 74"
                      className="w-full h-auto"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Trailer Box Body */}
                      <rect x="5" y="6" width="122" height="46" fill="#FFFFFF" rx="4" />
                      <rect x="7" y="8" width="118" height="42" fill="#F8FAFC" />

                      {/* Lower Blue Banner Stripe */}
                      <rect x="5" y="32" width="122" height="20" fill="#1C58CA" rx="0" />

                      {/* Diagonal Orange Accent Stripe */}
                      <path d="M5 38 L38 6 L50 6 L17 38 Z" fill="#ff7824" />

                      {/* Branding text on trailer */}
                      <text
                        x="18"
                        y="24"
                        fill="#072460"
                        fontSize="12"
                        fontWeight="900"
                        fontFamily="sans-serif"
                        letterSpacing="-0.3"
                      >
                        EasyFly
                      </text>
                      <text
                        x="18"
                        y="30"
                        fill="#ff7824"
                        fontSize="5"
                        fontWeight="800"
                        fontFamily="sans-serif"
                        letterSpacing="0.8"
                      >
                        LOGISTICS
                      </text>

                      {/* Subtle Circular Highlight on Blue Base */}
                      <circle cx="95" cy="42" r="14" fill="#3b82f6" opacity="0.35" />

                      {/* Cabin (Front of truck on the Right in Vibrant Orange #ff7824) */}
                      <path
                        d="M127 16 L156 16 C163 16 170 21 174 29 L178 38 L178 52 L127 52 Z"
                        fill="#ff7824"
                      />

                      {/* Windshield Window */}
                      <path
                        d="M137 20 L156 20 C160 20 164 23 166 27 L168 32 L137 32 Z"
                        fill="#dbeafe"
                      />

                      {/* Headlight & Bumper */}
                      <rect x="174" y="40" width="4" height="6" fill="#FEF08A" rx="1" />
                      <rect x="170" y="47" width="9" height="5" fill="#334155" rx="1" />

                      {/* Wheels Base Support */}
                      <rect x="5" y="52" width="173" height="4" fill="#072460" rx="2" />

                      {/* Wheels */}
                      <circle cx="32" cy="56" r="10" fill="#072460" />
                      <circle cx="32" cy="56" r="4.5" fill="#FFFFFF" />

                      <circle cx="56" cy="56" r="10" fill="#072460" />
                      <circle cx="56" cy="56" r="4.5" fill="#FFFFFF" />

                      <circle cx="152" cy="56" r="10" fill="#072460" />
                      <circle cx="152" cy="56" r="4.5" fill="#FFFFFF" />

                      {/* Dashed Road Line */}
                      <line
                        x1="0"
                        y1="68"
                        x2="190"
                        y2="68"
                        stroke="#cbd5e1"
                        strokeWidth="3.5"
                        strokeDasharray="10 8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right Column: Accordion Questions matching Image 1 */}
              <div className="lg:col-span-7 space-y-4">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className={`rounded-[22px] sm:rounded-[24px] transition-all relative overflow-hidden ${isOpen
                          ? "bg-white border border-[#dce7f6] shadow-[0_20px_50px_rgba(7,36,98,0.12)]"
                          : "bg-white border border-[#dce7f6] shadow-sm hover:border-[#1864f4]/40"
                        }`}
                    >
                      {/* Vertical Left Orange Accent Bar on Active Item */}
                      {isOpen && (
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 sm:w-2 bg-[#ff7824]" />
                      )}

                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className={`w-full py-5 sm:py-5.5 flex items-center justify-between gap-4 text-left cursor-pointer transition-all ${isOpen ? "pl-7 sm:pl-8 pr-6 sm:pr-7" : "px-6 sm:px-7"
                          }`}
                      >
                        <span className="font-extrabold text-base sm:text-[17px] text-[#072460] tracking-tight">
                          {faq.q}
                        </span>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${isOpen
                              ? "bg-[#ff7824] text-white shadow-md"
                              : "bg-[#ebf3ff] text-[#1864f4]"
                            }`}
                        >
                          {isOpen ? (
                            <Minus className="w-4 h-4 stroke-[3]" />
                          ) : (
                            <Plus className="w-4 h-4 stroke-[2.5]" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="pl-7 sm:pl-8 pr-6 sm:pr-7 pb-6 pt-0 text-xs sm:text-sm text-[#52647c] leading-relaxed font-normal animate-in fade-in duration-200">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. CTA BANNER ("Prefer to talk it through?")                              */}
        {/* ========================================================================= */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[32px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-[0_30px_70px_rgba(255,120,36,0.42),0_20px_50px_rgba(7,36,98,0.22)] text-left bg-gradient-to-r from-[#ff9944] via-[#ff882b] to-[#ff781d]">
              {/* Top-Right Decorative Dot Matrix Grid */}
              <div className="absolute top-6 right-8 sm:right-12 grid grid-cols-7 gap-3 opacity-25 pointer-events-none">
                {Array.from({ length: 28 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                ))}
              </div>

              {/* Decorative Semicircles: Left Arc & Crisp Semicircle under the Truck on the Right (Compact Sizing) */}
              <div className="absolute -top-16 -left-16 w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-white/[0.08] pointer-events-none" />
              <div className="absolute -bottom-20 right-0 sm:-right-4 w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-white/[0.09] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                {/* Left 7 Cols: Heading, Subtitle & Buttons */}
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="text-2xl sm:text-4xl lg:text-[40px] font-black text-white tracking-tight leading-[1.15]">
                    Prefer to talk it through?
                  </h3>
                  <p className="text-white/95 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                    Call our freight team any time. We’re always happy to help
                    you find the right route.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-3">
                    <a
                      href="#quote-section"
                      className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-white hover:bg-slate-50 text-[#072460] font-black rounded-full text-xs sm:text-sm shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Get a Free Quote</span>
                      <ArrowRight className="w-4 h-4 text-[#ff7824] stroke-[2.5]" />
                    </a>

                    <a
                      href={`tel:${TOP_BAR_DATA.supportPhone.replace(/[^0-9+]/g, "")}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 border-2 border-white/80 hover:border-white hover:bg-white/10 text-white font-bold rounded-full text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <span>Call {TOP_BAR_DATA.supportPhone}</span>
                    </a>
                  </div>
                </div>

                {/* Right 5 Cols: Canonical Hero Truck Visual on Lengthened White Dashed Road */}
                <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-end select-none self-end pt-6 lg:pt-8 translate-y-3 sm:translate-y-5 lg:translate-y-7 -mb-2 lg:-mb-4">
                  <div className="w-64 sm:w-80 relative">
                    <svg
                      viewBox="0 0 190 76"
                      className="w-full h-auto drop-shadow-md overflow-visible"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Trailer Box Body */}
                      <rect x="5" y="6" width="122" height="46" fill="#FFFFFF" rx="4" />
                      <rect x="7" y="8" width="118" height="42" fill="#F8FAFC" />

                      {/* Lower Blue Banner Stripe */}
                      <rect x="5" y="32" width="122" height="20" fill="#1C58CA" rx="0" />

                      {/* Diagonal Orange Accent Stripe */}
                      <path d="M5 38 L38 6 L50 6 L17 38 Z" fill="#ff7824" />

                      {/* Branding text on trailer */}
                      <text
                        x="18"
                        y="24"
                        fill="#072460"
                        fontSize="12"
                        fontWeight="900"
                        fontFamily="sans-serif"
                        letterSpacing="-0.3"
                      >
                        EasyFly
                      </text>
                      <text
                        x="18"
                        y="30"
                        fill="#ff7824"
                        fontSize="5"
                        fontWeight="800"
                        fontFamily="sans-serif"
                        letterSpacing="0.8"
                      >
                        LOGISTICS
                      </text>

                      {/* Subtle Circular Highlight on Blue Base */}
                      <circle cx="95" cy="42" r="14" fill="#3b82f6" opacity="0.35" />

                      {/* Cabin in Vibrant Orange */}
                      <path
                        d="M127 16 L156 16 C163 16 170 21 174 29 L178 38 L178 52 L127 52 Z"
                        fill="#ff7824"
                      />

                      {/* Windshield Window */}
                      <path
                        d="M137 20 L156 20 C160 20 164 23 166 27 L168 32 L137 32 Z"
                        fill="#dbeafe"
                      />

                      {/* Headlight & Bumper */}
                      <rect x="174" y="40" width="4" height="6" fill="#FEF08A" rx="1" />
                      <rect x="170" y="47" width="9" height="5" fill="#334155" rx="1" />

                      {/* Wheels Base Support */}
                      <rect x="5" y="52" width="173" height="4" fill="#072460" rx="2" />

                      {/* Wheels */}
                      <circle cx="32" cy="56" r="10" fill="#072460" />
                      <circle cx="32" cy="56" r="4.5" fill="#FFFFFF" />

                      <circle cx="56" cy="56" r="10" fill="#072460" />
                      <circle cx="56" cy="56" r="4.5" fill="#FFFFFF" />

                      <circle cx="152" cy="56" r="10" fill="#072460" />
                      <circle cx="152" cy="56" r="4.5" fill="#FFFFFF" />

                      {/* Lengthened & Thinner White Dashed Road Line */}
                      <line
                        x1="-90"
                        y1="70"
                        x2="280"
                        y2="70"
                        stroke="#ffffff"
                        strokeWidth="2.5"
                        strokeDasharray="10 7"
                        strokeLinecap="round"
                        opacity="0.95"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ContactPageContent />
    </Suspense>
  );
}
