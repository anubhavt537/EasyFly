"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/lib/context/AuthContext";
import { ShipmentTrackerModal } from "@/components/tracking/ShipmentTrackerModal";
import { FinalQuotationCard } from "@/components/dashboard/FinalQuotationCard";
import { InvoicesCard } from "@/components/dashboard/InvoicesCard";
import { InvoiceModal } from "@/components/dashboard/InvoiceModal";
import { QuotationModal } from "@/components/dashboard/QuotationModal";
import { QuotationItem, InvoiceItem } from "@/components/dashboard/types";
import {
  Lock,
  Package,
  TrendingUp,
  Clock,
  ShieldCheck,
  FileText,
  PlusCircle,
  ExternalLink,
  LogOut,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Building,
  Mail,
  Phone,
  User,
  Search,
  Filter,
  X,
  ListFilter,
  RotateCcw,
  Plane,
  Ship,
  Truck,
  Warehouse,
  CheckCircle2,
  Receipt,
  CreditCard,
  Download,
  Zap,
  Check,
} from "lucide-react";

interface ShipmentItem {
  id: string;
  origin: string;
  destination: string;
  mode: string;
  status: "In transit" | "Out for delivery" | "Delivered" | "Customs cleared";
  weight: string;
  eta: string;
  customs: "Cleared" | "In Review" | "Inspection";
  carrier?: string;
  rate?: string;
}

interface InquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceNeeded: string;
  shipmentType: string;
  shippingFrom: string;
  shippingTo: string;
  message: string;
  submittedDate: string;
  status: "Under Desk Review" | "Specialist Contacting" | "Proposal Sent" | "Desk Assigned";
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, openAuthModal, logout } = useAuth();
  const [selectedTrackingCode, setSelectedTrackingCode] = useState<string | null>(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryItem | null>(null);

  // New Modals for Invoices and Final Quotations
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceItem | null>(null);
  const [selectedQuotation, setSelectedQuotation] = useState<QuotationItem | null>(null);
  const [finalizingQuoteId, setFinalizingQuoteId] = useState<string | null>(null);
  const [payingInvoiceId, setPayingInvoiceId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<{
    type: "success" | "info";
    message: string;
  } | null>(null);

  // View state: "overview" | "consignments" | "quotes" | "invoices" | "quotations"
  const [viewMode, setViewMode] = useState<
    "overview" | "consignments" | "quotes" | "invoices" | "quotations"
  >("overview");

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMode, setSelectedMode] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Client Final Quotations (User can finalize just with the button)
  const [quotations, setQuotations] = useState<QuotationItem[]>([
    {
      id: "QT-2026-9041",
      inquiryRef: "INQ-8924",
      origin: "Shanghai PVG, CN",
      destination: "Frankfurt FRA, DE",
      mode: "Air Freight Priority Express",
      carrier: "Lufthansa Cargo LH8402",
      weight: "1,240 kg",
      volume: "4.2 CBM",
      commodity: "Precision Medical & Diagnostic Components",
      transitTime: "36 - 48 Hours",
      validUntil: "Oct 28, 2026",
      baseRate: 5084,
      fuelSurcharge: 686,
      handlingFee: 380,
      customsFee: 300,
      totalRate: 6450,
      currency: "USD",
      status: "Ready to Finalize",
      notes: "Direct express slot reserved on LH8402. Guaranteed temperature-monitored hold with automated customs pre-clearance.",
    },
    {
      id: "QT-2026-8819",
      inquiryRef: "INQ-8419",
      origin: "Hamburg Port, DE",
      destination: "Dubai Jebel Ali, AE",
      mode: "Ocean FCL Container",
      carrier: "Maersk Line MSK-921",
      weight: "18,400 kg",
      volume: "2x 40ft High Cube",
      commodity: "Industrial Machinery Parts",
      transitTime: "14 Days",
      validUntil: "Nov 02, 2026",
      baseRate: 2450,
      fuelSurcharge: 420,
      handlingFee: 210,
      customsFee: 120,
      totalRate: 3200,
      currency: "USD",
      status: "Ready to Finalize",
      notes: "Port-to-port ocean liner rate. 14 days free detention & demurrage at Jebel Ali port included.",
    },
    {
      id: "QT-2026-7730",
      inquiryRef: "INQ-7731",
      origin: "Chicago O'Hare, US",
      destination: "Toronto Pearson, CA",
      mode: "Intermodal Road & Rail Expedited",
      carrier: "Canadian National Freight",
      weight: "820 kg",
      volume: "2 Standard Euro Pallets",
      commodity: "Automotive Precision Assemblies",
      transitTime: "Guaranteed 18:00 EST",
      validUntil: "Oct 15, 2026",
      baseRate: 1150,
      fuelSurcharge: 120,
      handlingFee: 80,
      customsFee: 70,
      totalRate: 1420,
      currency: "USD",
      status: "Finalized",
      notes: "Expedited cross-border PAPS customs clearance active.",
      finalizedAt: "Oct 13, 2026, 11:30 EST",
      assignedWaybill: "EF-51920",
    },
  ]);

  // Client Commercial Invoices (User can view, pay, and download invoices)
  const [invoices, setInvoices] = useState<InvoiceItem[]>([
    {
      id: "INV-2026-1048",
      shipmentId: "EF-88102",
      description: "Ocean FCL Container (40ft HC) - Rotterdam Port to New York JFK",
      amount: 3200,
      currency: "USD",
      issueDate: "Oct 18, 2026",
      dueDate: "Oct 28, 2026",
      status: "Payment Due",
      items: [
        { name: "Ocean Freight Linehaul Slot", description: "40ft High Cube container slot", amount: 2450 },
        { name: "Bunker Adjustment Factor (BAF)", description: "Low sulfur ocean fuel index", amount: 420 },
        { name: "Origin Port Terminal Handling (THC)", description: "Rotterdam container terminal fee", amount: 210 },
        { name: "US Automated Manifest Filing (AMS)", description: "CBP electronic pre-filing", amount: 120 },
      ],
    },
    {
      id: "INV-2026-0922",
      shipmentId: "EF-20418",
      description: "Air Freight Express Priority - Shanghai PVG to Frankfurt FRA",
      amount: 6450,
      currency: "USD",
      issueDate: "Oct 14, 2026",
      dueDate: "Oct 24, 2026",
      paidDate: "Oct 19, 2026",
      status: "Paid",
      paymentMethod: "Corporate Wire Transfer (Ref #WT-94281)",
      items: [
        { name: "Priority Air Cargo Space", description: "1,240 kg chargeable weight @ $4.10/kg", amount: 5084 },
        { name: "Fuel & Security Surcharges (FSC/SSC)", description: "IATA international flight surcharges", amount: 686 },
        { name: "Apron Handling & Scanning (THC)", description: "Express tarmac transfer & screening", amount: 380 },
        { name: "Automated Export Customs Clearance", description: "EDI broker pre-clearance filing", amount: 300 },
      ],
    },
    {
      id: "INV-2026-0814",
      shipmentId: "EF-51920",
      description: "Intermodal Road & Rail Expedited - Chicago O'Hare to Toronto Pearson",
      amount: 1420,
      currency: "USD",
      issueDate: "Oct 09, 2026",
      dueDate: "Oct 19, 2026",
      paidDate: "Oct 14, 2026",
      status: "Paid",
      paymentMethod: "Automated ACH Transfer (Chase Comm ••8194)",
      items: [
        { name: "Dedicated 2-Pallet Tractor Linehaul", description: "Expedited regional cross-border", amount: 1150 },
        { name: "Customs PAPS / EDI Bond Filing", description: "Commercial import clearance processing", amount: 150 },
        { name: "Regional Diesel Fuel Index", description: "Highway carrier fuel index", amount: 120 },
      ],
    },
    {
      id: "INV-2026-0703",
      shipmentId: "EF-30114",
      description: "Air Freight Priority Heavy Cargo - Singapore SIN to Los Angeles LAX",
      amount: 11200,
      currency: "USD",
      issueDate: "Sep 25, 2026",
      dueDate: "Oct 05, 2026",
      paidDate: "Oct 02, 2026",
      status: "Paid",
      paymentMethod: "Corporate Credit Card (Amex Corporate ••4012)",
      items: [
        { name: "Heavy Lift Air Cargo Hold", description: "2,150 kg priority main-deck space", amount: 9400 },
        { name: "Refrigerated Ramp Transfer", description: "SIN and LAX tarmac cold chain handling", amount: 950 },
        { name: "Dangerous Goods Certification", description: "IATA Lithium battery certification", amount: 450 },
        { name: "Export Security & Dual-View X-Ray", description: "TSA certified dual-view screening", amount: 400 },
      ],
    },
  ]);

  // Handler for Finalizing a Quotation with just a single click
  const handleFinalizeQuote = (quoteId: string) => {
    setFinalizingQuoteId(quoteId);

    setTimeout(() => {
      const generatedWaybill = `EF-${Math.floor(20000 + Math.random() * 79999)}`;
      const generatedInvoiceId = `INV-2026-${Math.floor(1100 + Math.random() * 899)}`;

      setQuotations((prev) =>
        prev.map((q) => {
          if (q.id === quoteId) {
            return {
              ...q,
              status: "Finalized",
              finalizedAt:
                "Today, " +
                new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              assignedWaybill: generatedWaybill,
            };
          }
          return q;
        })
      );

      // Automatically generate corresponding invoice for this confirmed booking
      const targetQuote = quotations.find((q) => q.id === quoteId);
      if (targetQuote) {
        const newInvoice: InvoiceItem = {
          id: generatedInvoiceId,
          shipmentId: generatedWaybill,
          description: `${targetQuote.mode} - ${targetQuote.origin.split(",")[0]} to ${targetQuote.destination.split(",")[0]}`,
          amount: targetQuote.totalRate,
          currency: targetQuote.currency,
          issueDate: "Today",
          dueDate: "In 10 days",
          status: "Payment Due",
          items: [
            { name: "Base Linehaul Freight", description: `${targetQuote.weight} cargo`, amount: targetQuote.baseRate },
            { name: "Fuel & Security Surcharges (FSC)", description: "Carrier surcharge", amount: targetQuote.fuelSurcharge },
            { name: "Terminal Ground Handling (THC)", description: "Airport/port handling", amount: targetQuote.handlingFee },
            { name: "Customs Automated Filing", description: "Broker fee", amount: targetQuote.customsFee },
          ],
        };
        setInvoices((prev) => [newInvoice, ...prev]);
      }

      setFinalizingQuoteId(null);
      setStatusNotice({
        type: "success",
        message: `Quotation ${quoteId} finalized! Waybill ${generatedWaybill} generated and Commercial Invoice ${generatedInvoiceId} issued. Your booking is confirmed.`,
      });
    }, 600);
  };

  // Handler for Instant Invoice Payment
  const handlePayInvoice = (invoiceId: string) => {
    setPayingInvoiceId(invoiceId);

    setTimeout(() => {
      setInvoices((prev) =>
        prev.map((inv) => {
          if (inv.id === invoiceId) {
            return {
              ...inv,
              status: "Paid",
              paidDate:
                "Today, " +
                new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              paymentMethod: "Instant Commercial Wire Settlement",
            };
          }
          return inv;
        })
      );

      setPayingInvoiceId(null);
      setStatusNotice({
        type: "success",
        message: `Invoice ${invoiceId} paid successfully! Payment receipt is updated.`,
      });
    }, 600);
  };

  // Client Consignments Data
  const clientShipments: ShipmentItem[] = [
    {
      id: "EF-20418",
      origin: "Shanghai PVG, CN",
      destination: "Frankfurt FRA, DE",
      mode: "Air Freight Express",
      status: "In transit",
      weight: "1,240 kg",
      eta: "Tomorrow, 14:30 CET",
      customs: "Cleared",
      carrier: "Lufthansa Cargo LH8402",
      rate: "$6,450 USD",
    },
    {
      id: "EF-88102",
      origin: "Rotterdam Port, NL",
      destination: "New York JFK, US",
      mode: "Ocean FCL Container",
      status: "In transit",
      weight: "18,400 kg",
      eta: "Oct 24, 2026",
      customs: "In Review",
      carrier: "Maersk Line MSK-921",
      rate: "$3,200 USD",
    },
    {
      id: "EF-51920",
      origin: "Chicago O'Hare, US",
      destination: "Toronto Pearson, CA",
      mode: "Intermodal Road & Rail",
      status: "Out for delivery",
      weight: "820 kg",
      eta: "Today, 18:00 EST",
      customs: "Cleared",
      carrier: "Canadian National Freight",
      rate: "$1,420 USD",
    },
    {
      id: "EF-30114",
      origin: "Singapore SIN, SG",
      destination: "Los Angeles LAX, US",
      mode: "Air Freight Priority",
      status: "In transit",
      weight: "2,150 kg",
      eta: "Oct 22, 2026",
      customs: "Cleared",
      carrier: "Singapore Airlines Cargo",
      rate: "$11,200 USD",
    },
    {
      id: "EF-77290",
      origin: "Hamburg Port, DE",
      destination: "Dubai Jebel Ali, AE",
      mode: "Ocean LCL Consolidated",
      status: "Customs cleared",
      weight: "4,600 kg",
      eta: "Oct 28, 2026",
      customs: "Cleared",
      carrier: "Hapag-Lloyd Express",
      rate: "$2,850 USD",
    },
    {
      id: "EF-94021",
      origin: "London Heathrow, UK",
      destination: "Tokyo Haneda, JP",
      mode: "Cold Chain Air Freight",
      status: "Delivered",
      weight: "640 kg",
      eta: "Delivered Oct 12, 2026",
      customs: "Cleared",
      carrier: "British Airways World Cargo",
      rate: "$4,980 USD",
    },
  ];

  // Client Contact Form Inquiries Data (Matches Contact Form submission fields)
  const clientInquiries: InquiryItem[] = [
    {
      id: "INQ-8924",
      fullName: "Marcus Vance",
      email: "marcus.vance@apexlogistics.com",
      phone: "+1 (555) 349-8812",
      company: "Apex Global Supply",
      serviceNeeded: "Air Freight",
      shipmentType: "Express Air Priority",
      shippingFrom: "Shanghai, China",
      shippingTo: "Frankfurt, Germany",
      message: "Urgent express cargo capacity needed for 1,200 kg high-value medical components. Require priority flight with temperature monitoring.",
      submittedDate: "Today, 10:45 AM",
      status: "Specialist Contacting",
    },
    {
      id: "INQ-8419",
      fullName: "Marcus Vance",
      email: "marcus.vance@apexlogistics.com",
      phone: "+1 (555) 349-8812",
      company: "Apex Global Supply",
      serviceNeeded: "Ocean Freight",
      shipmentType: "FCL Container",
      shippingFrom: "Hamburg, Germany",
      shippingTo: "Dubai Jebel Ali, UAE",
      message: "Looking for 2x 40ft High Cube containers for industrial machinery. Estimated cargo readiness Oct 30, request port-to-port quote.",
      submittedDate: "Yesterday, 16:20",
      status: "Under Desk Review",
    },
    {
      id: "INQ-7731",
      fullName: "Marcus Vance",
      email: "marcus.vance@apexlogistics.com",
      phone: "+1 (555) 349-8812",
      company: "Apex Global Supply",
      serviceNeeded: "Road Transportation",
      shipmentType: "Intermodal Road & Rail",
      shippingFrom: "Chicago, United States",
      shippingTo: "Toronto, Canada",
      message: "Cross-border expedited road freight for automotive assemblies, approximately 850 kg on 2 euro pallets with customs pre-clearance.",
      submittedDate: "Oct 13, 2026",
      status: "Proposal Sent",
    },
    {
      id: "INQ-6612",
      fullName: "Marcus Vance",
      email: "marcus.vance@apexlogistics.com",
      phone: "+1 (555) 349-8812",
      company: "Apex Global Supply",
      serviceNeeded: "Cold Chain Logistics",
      shipmentType: "Reefer Temperature Controlled",
      shippingFrom: "Singapore, Singapore",
      shippingTo: "Los Angeles, United States",
      message: "Biopharma temperature-controlled shipment (+2°C to +8°C) with continuous active data logger telematics and refrigerated tarmac transfer.",
      submittedDate: "Oct 11, 2026",
      status: "Desk Assigned",
    },
    {
      id: "INQ-5520",
      fullName: "Marcus Vance",
      email: "marcus.vance@apexlogistics.com",
      phone: "+1 (555) 349-8812",
      company: "Apex Global Supply",
      serviceNeeded: "Customs Brokerage",
      shipmentType: "Import Clearance & Duty Bond",
      shippingFrom: "Rotterdam, Netherlands",
      shippingTo: "New York JFK, United States",
      message: "Need customs classification assistance for HS Code 8471 import tariffs and automated AMS pre-filing bond setup.",
      submittedDate: "Oct 08, 2026",
      status: "Proposal Sent",
    },
    {
      id: "INQ-4318",
      fullName: "Marcus Vance",
      email: "marcus.vance@apexlogistics.com",
      phone: "+1 (555) 349-8812",
      company: "Apex Global Supply",
      serviceNeeded: "Air Freight",
      shipmentType: "Consolidated Standard Air",
      shippingFrom: "London Heathrow, UK",
      shippingTo: "Tokyo Haneda, Japan",
      message: "Regular monthly consolidated air shipment request for luxury retail apparel, roughly 600 kg volume packaged on standard skids.",
      submittedDate: "Oct 05, 2026",
      status: "Desk Assigned",
    },
  ];

  // Filtered Consignments
  const filteredShipments = useMemo(() => {
    return clientShipments.filter((s) => {
      if (selectedMode !== "all" && !s.mode.toLowerCase().includes(selectedMode.toLowerCase())) {
        return false;
      }
      if (selectedStatus !== "all" && s.status.toLowerCase() !== selectedStatus.toLowerCase()) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          s.id.toLowerCase().includes(q) ||
          s.origin.toLowerCase().includes(q) ||
          s.destination.toLowerCase().includes(q) ||
          s.mode.toLowerCase().includes(q) ||
          s.status.toLowerCase().includes(q) ||
          (s.carrier && s.carrier.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [clientShipments, selectedMode, selectedStatus, searchQuery]);

  // Filtered Contact Form Inquiries
  const filteredInquiries = useMemo(() => {
    return clientInquiries.filter((inq) => {
      if (
        selectedMode !== "all" &&
        !inq.serviceNeeded.toLowerCase().includes(selectedMode.toLowerCase()) &&
        !inq.shipmentType.toLowerCase().includes(selectedMode.toLowerCase())
      ) {
        return false;
      }
      if (
        selectedStatus !== "all" &&
        inq.status.toLowerCase() !== selectedStatus.toLowerCase()
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        return (
          inq.id.toLowerCase().includes(query) ||
          inq.fullName.toLowerCase().includes(query) ||
          inq.company.toLowerCase().includes(query) ||
          inq.shippingFrom.toLowerCase().includes(query) ||
          inq.shippingTo.toLowerCase().includes(query) ||
          inq.serviceNeeded.toLowerCase().includes(query) ||
          inq.shipmentType.toLowerCase().includes(query) ||
          inq.message.toLowerCase().includes(query) ||
          inq.status.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [clientInquiries, selectedMode, selectedStatus, searchQuery]);

  const handleOpenTracker = (code: string) => {
    setSelectedTrackingCode(code);
    setIsTrackerOpen(true);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedMode("all");
    setSelectedStatus("all");
  };

  const getModeIcon = (modeStr: string) => {
    const lower = modeStr.toLowerCase();
    if (lower.includes("air")) return <Plane className="w-3.5 h-3.5 text-blue-500" />;
    if (lower.includes("ocean")) return <Ship className="w-3.5 h-3.5 text-cyan-600" />;
    if (lower.includes("road") || lower.includes("rail"))
      return <Truck className="w-3.5 h-3.5 text-orange-500" />;
    return <Warehouse className="w-3.5 h-3.5 text-purple-500" />;
  };

  // If user is NOT logged in: Locked State
  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50">
        <Header />

        <main className="flex-1 flex items-center justify-center py-20 px-4">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-orange-100 text-[#ff7824] flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                Authentication Required
              </span>
              <h1 className="text-2xl font-black text-[#0a1633] tracking-tight">
                Client Dashboard Locked
              </h1>
              <p className="text-sm text-slate-500 leading-relaxed">
                You must sign in with your verified shipper account to access active consignments, live customs telematics, and quotes.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 text-left space-y-2">
              <div className="flex items-center gap-2 font-semibold text-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Protected Shipper Features:
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-500 pl-1">
                <li>Real-time multi-leg waypoint status</li>
                <li>One-click commercial quote approval</li>
                <li>Download customs broker clearance docs</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  openAuthModal(
                    "login",
                    "Please sign in or create an account to access the Client Dashboard."
                  )
                }
                className="w-full py-3.5 px-6 btn-orange-glow font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Sign In or Register</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/"
                className="block text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
              >
                Return to Homepage
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // Authenticated Client Dashboard
  return (
    <div className="flex flex-col min-h-screen bg-slate-100/70">
      <Header />

      <main className="flex-1 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top Banner / Welcome Bar */}
          <div
            className="text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #072562 0%, #0d388e 35%, #134db8 65%, #185ecf 100%)",
            }}
          >
            {/* Diagonal Orange Semicircles (0.10 transparent) */}
            {/* 1. Bottom-Left Diagonal Semicircle */}
            <div className="absolute -bottom-16 -left-16 sm:-bottom-20 sm:-left-20 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-[#ff7824]/[0.10] border border-[#ff7824]/15 pointer-events-none z-0" />

            {/* 2. Top-Right Diagonal Semicircle */}
            <div className="absolute -top-16 -right-16 sm:-top-20 sm:-right-20 w-48 sm:w-64 h-48 sm:h-64 rounded-full bg-[#ff7824]/[0.10] border border-[#ff7824]/15 pointer-events-none z-0" />

            {/* Top-Right Decorative Dot Matrix */}
            <div className="absolute top-4 right-10 w-36 h-20 bg-[radial-gradient(#ffffff20_1.5px,transparent_1.5px)] [background-size:12px_12px] pointer-events-none z-0 opacity-40" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Verified Client Account
                  </span>
                  <span className="text-xs text-blue-200/80 font-mono">
                    ID: {user.id}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Welcome back, {user.name}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-xs text-blue-200/80">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-orange-400" />
                    {user.company || "Apex Global Supply"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-orange-400" />
                    {user.email}
                  </span>
                </div>
              </div>

              {/* Actions & Navigation Controls */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenTracker("EF-20418")}
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Live Tracker</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-200" />
                </button>

                <Link
                  href="/#quote-section"
                  className="px-5 py-2.5 btn-orange-glow text-xs font-bold flex items-center gap-2 shadow-lg"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>New Freight Quote</span>
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="p-2.5 bg-white/10 hover:bg-red-500/20 text-slate-300 hover:text-red-300 rounded-xl transition-all border border-white/10 cursor-pointer"
                  title="Sign out of client session"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Note about future dashboard configuration */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-blue-200/90">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-400 shrink-0" />
                <span>
                  <strong>Client Dashboard:</strong> Real-time telematics, one-click commercial quote approval, and automated freight billing statements.
                </span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-xs">
            <button
              type="button"
              onClick={() => {
                resetFilters();
                setViewMode("overview");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === "overview"
                  ? "bg-[#0a1633] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <span>Dashboard Overview</span>
            </button>

            <button
              type="button"
              onClick={() => {
                resetFilters();
                setViewMode("quotations");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === "quotations"
                  ? "bg-[#ff7824] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Final Quotations ({quotations.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                resetFilters();
                setViewMode("invoices");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === "invoices"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Receipt className="w-3.5 h-3.5" />
              <span>Invoices &amp; Billing ({invoices.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                resetFilters();
                setViewMode("consignments");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === "consignments"
                  ? "bg-[#0a1633] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Waybills ({clientShipments.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                resetFilters();
                setViewMode("quotes");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === "quotes"
                  ? "bg-[#0a1633] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Freight Inquiries ({clientInquiries.length})</span>
            </button>
          </div>

          {/* ========================================================================= */}
          {/* DEDICATED VIEW: FINAL QUOTATIONS TAB                                      */}
          {/* ========================================================================= */}
          {viewMode === "quotations" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    setViewMode("overview");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 hover:text-black font-extrabold text-xs sm:text-sm hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#ff7824]" />
                  <span>Back to Dashboard Overview</span>
                </button>
              </div>

              <FinalQuotationCard
                quotations={quotations}
                onFinalize={handleFinalizeQuote}
                finalizingQuoteId={finalizingQuoteId}
                onViewDetails={(q) => setSelectedQuotation(q)}
                onTrackWaybill={(code) => handleOpenTracker(code)}
              />
            </div>
          )}

          {/* ========================================================================= */}
          {/* DEDICATED VIEW: INVOICES & BILLING TAB                                    */}
          {/* ========================================================================= */}
          {viewMode === "invoices" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    setViewMode("overview");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 hover:text-black font-extrabold text-xs sm:text-sm hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#ff7824]" />
                  <span>Back to Dashboard Overview</span>
                </button>
              </div>

              <InvoicesCard
                invoices={invoices}
                onViewInvoice={(inv) => setSelectedInvoice(inv)}
                onPayNow={handlePayInvoice}
                payingInvoiceId={payingInvoiceId}
              />
            </div>
          )}

          {/* ========================================================================= */}
          {/* 1. DEDICATED TABLE: ALL LIVE CARGO WAYBILLS & CONSIGNMENTS                */}
          {/* ========================================================================= */}
          {viewMode === "consignments" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Top Controls: Back Button & Switch to Quotes Table */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    setViewMode("overview");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 hover:text-black font-extrabold text-xs sm:text-sm hover:bg-slate-50 transition-all shadow-sm cursor-pointer self-start"
                >
                  <ArrowLeft className="w-4 h-4 text-[#ff7824]" />
                  <span>Back to Dashboard Overview</span>
                </button>

                {/* View switcher pill */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-semibold hidden sm:inline">Switch Table:</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetFilters();
                      setViewMode("quotes");
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#ff7824] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm hover:border-orange-300"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#ff7824]" />
                    <span>View Freight Inquiries Table ({clientInquiries.length})</span>
                  </button>
                </div>
              </div>

              {/* Waybills Table Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                      Live Consignments Database
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Showing {filteredShipments.length} of {clientShipments.length} Waybills
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0a1633] tracking-tight mt-1.5">
                    Live Cargo Waybills & Consignments
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Real-time container telematics, vessel/flight milestones, and customs status.
                  </p>
                </div>

                {/* Search & Filter Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-6 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search waybill #, origin, destination, carrier..."
                      className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="lg:col-span-3">
                    <select
                      value={selectedMode}
                      onChange={(e) => setSelectedMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="all">All Freight Modes</option>
                      <option value="air">Air Freight</option>
                      <option value="ocean">Ocean Freight</option>
                      <option value="road">Road & Rail</option>
                      <option value="cold">Cold Chain</option>
                    </select>
                  </div>

                  <div className="lg:col-span-3 flex items-center gap-2">
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="all">All Transit Statuses</option>
                      <option value="in transit">In transit</option>
                      <option value="out for delivery">Out for delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="customs cleared">Customs cleared</option>
                    </select>

                    {(searchQuery || selectedMode !== "all" || selectedStatus !== "all") && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
                        title="Reset filters"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Waybills Dedicated Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="py-3.5 px-4">Waybill #</th>
                        <th className="py-3.5 px-4">Route & Destination</th>
                        <th className="py-3.5 px-4">Service & Carrier</th>
                        <th className="py-3.5 px-4">Weight</th>
                        <th className="py-3.5 px-4">Transit Status</th>
                        <th className="py-3.5 px-4">Customs</th>
                        <th className="py-3.5 px-4">Contract Rate</th>
                        <th className="py-3.5 px-4">ETA Milestone</th>
                        <th className="py-3.5 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredShipments.length > 0 ? (
                        filteredShipments.map((shipment) => (
                          <tr
                            key={shipment.id}
                            className="hover:bg-slate-50/90 transition-colors"
                          >
                            <td className="py-3.5 px-4 font-mono font-bold text-[#0a1633] whitespace-nowrap">
                              {shipment.id}
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">
                              {shipment.origin} → {shipment.destination}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="flex items-center gap-1.5 text-xs text-slate-800 font-medium">
                                {getModeIcon(shipment.mode)}
                                <span>{shipment.mode}</span>
                              </div>
                              {shipment.carrier && (
                                <span className="text-[11px] text-slate-400 block mt-0.5">
                                  {shipment.carrier}
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 font-medium text-slate-600 whitespace-nowrap">
                              {shipment.weight}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`w-2 h-2 rounded-full ${
                                    shipment.status === "Delivered"
                                      ? "bg-emerald-500"
                                      : "bg-emerald-400 animate-pulse"
                                  }`}
                                />
                                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                                  {shipment.status}
                                </span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                  shipment.customs === "Cleared"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {shipment.customs}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-[#0a1633] whitespace-nowrap">
                              {shipment.rate}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                              {shipment.eta}
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleOpenTracker(shipment.id)}
                                className="px-3.5 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#ff7824] font-bold text-xs transition-colors cursor-pointer"
                              >
                                Track Now
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={9} className="py-12 text-center text-slate-500 space-y-3">
                            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                              <Search className="w-6 h-6" />
                            </div>
                            <p className="font-bold text-slate-700 text-sm">
                              No cargo waybills match your search criteria.
                            </p>
                            <button
                              type="button"
                              onClick={resetFilters}
                              className="px-4 py-2 rounded-xl bg-orange-100 text-[#ff7824] font-bold text-xs hover:bg-orange-200 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Reset Filters</span>
                            </button>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Summary */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
                  <span>Showing <strong>{filteredShipments.length}</strong> of {clientShipments.length} active cargo consignments</span>
                  <span className="text-emerald-600 font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Telematics Synced
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 2. DEDICATED TABLE: ALL RECENT FREIGHT INQUIRIES & QUOTES                */}
          {/* ========================================================================= */}
          {viewMode === "quotes" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Top Controls: Back Button & Switch to Waybills Table */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    resetFilters();
                    setViewMode("overview");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 hover:text-black font-extrabold text-xs sm:text-sm hover:bg-slate-50 transition-all shadow-sm cursor-pointer self-start"
                >
                  <ArrowLeft className="w-4 h-4 text-[#ff7824]" />
                  <span>Back to Dashboard Overview</span>
                </button>

                {/* View switcher pill */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-semibold hidden sm:inline">Switch Table:</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetFilters();
                      setViewMode("consignments");
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#ff7824] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm hover:border-orange-300"
                  >
                    <Package className="w-3.5 h-3.5 text-blue-600" />
                    <span>View Waybills & Consignments Table ({clientShipments.length})</span>
                  </button>
                </div>
              </div>

              {/* Inquiries Table Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-orange-100 text-[#ff7824] text-xs font-bold uppercase tracking-wider">
                      Table 2: Contact Form Inquiries Database
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Showing {filteredInquiries.length} of {clientInquiries.length} Inquiries
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0a1633] tracking-tight mt-1.5">
                    Recent Freight Inquiries
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    Submissions from the &quot;Send us a message&quot; contact form. Displays sender info, service needed, shipment type, route, and cargo details.
                  </p>
                </div>

                {/* Search & Filter Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-6 relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search sender, company, route, service, cargo details..."
                      className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="lg:col-span-3">
                    <select
                      value={selectedMode}
                      onChange={(e) => setSelectedMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="all">All Services Needed</option>
                      <option value="air">Air Freight</option>
                      <option value="ocean">Ocean Freight</option>
                      <option value="road">Road Transportation</option>
                      <option value="cold">Cold Chain Logistics</option>
                      <option value="customs">Customs Brokerage</option>
                    </select>
                  </div>

                  <div className="lg:col-span-3 flex items-center gap-2">
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="all">All Inquiry Statuses</option>
                      <option value="under desk review">Under Desk Review</option>
                      <option value="specialist contacting">Specialist Contacting</option>
                      <option value="proposal sent">Proposal Sent</option>
                      <option value="desk assigned">Desk Assigned</option>
                    </select>

                    {(searchQuery || selectedMode !== "all" || selectedStatus !== "all") && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
                        title="Reset filters"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Inquiries Dedicated Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="py-3.5 px-4">Inquiry ID</th>
                        <th className="py-3.5 px-4">Sender & Company</th>
                        <th className="py-3.5 px-4">Service & Shipment Type</th>
                        <th className="py-3.5 px-4">Route (From → To)</th>
                        <th className="py-3.5 px-4">Cargo Details / Message</th>
                        <th className="py-3.5 px-4">Submitted</th>
                        <th className="py-3.5 px-4">Desk Status</th>
                        <th className="py-3.5 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {filteredInquiries.length > 0 ? (
                        filteredInquiries.map((inq) => (
                          <tr
                            key={inq.id}
                            className="hover:bg-slate-50/90 transition-colors"
                          >
                            <td className="py-3.5 px-4 font-mono font-bold text-[#0a1633] whitespace-nowrap">
                              {inq.id}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="font-bold text-slate-900">
                                {inq.fullName}
                              </div>
                              <div className="text-xs text-slate-500">
                                {inq.company}
                              </div>
                              <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                                {inq.email}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <div className="flex items-center gap-1.5 text-xs text-slate-800 font-bold">
                                {getModeIcon(inq.serviceNeeded)}
                                <span>{inq.serviceNeeded}</span>
                              </div>
                              <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium">
                                {inq.shipmentType}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 font-medium text-slate-800 whitespace-nowrap">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                                <span>{inq.shippingFrom}</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-0.5 pl-5">
                                <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                                <span>{inq.shippingTo}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 min-w-[240px] max-w-sm">
                              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed bg-slate-50 p-2 rounded-xl border border-slate-100">
                                &ldquo;{inq.message}&rdquo;
                              </p>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                              {inq.submittedDate}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                  inq.status.includes("Contacting")
                                    ? "bg-orange-100 text-[#ff7824]"
                                    : inq.status.includes("Proposal")
                                    ? "bg-emerald-100 text-emerald-800"
                                    : inq.status.includes("Assigned")
                                    ? "bg-blue-100 text-blue-800"
                                    : "bg-amber-100 text-amber-800"
                                }`}
                              >
                                {inq.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => setSelectedInquiry(inq)}
                                className="px-3.5 py-1.5 rounded-xl bg-[#0a1633] hover:bg-[#122452] text-white font-bold text-xs transition-colors cursor-pointer shadow-sm inline-flex items-center gap-1.5"
                              >
                                <span>View Form</span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={8} className="py-12 text-center text-slate-500 space-y-3">
                            <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                              <Search className="w-6 h-6" />
                            </div>
                            <p className="font-bold text-slate-700 text-sm">
                              No contact form inquiries match your search criteria.
                            </p>
                            <button
                              type="button"
                              onClick={resetFilters}
                              className="px-4 py-2 rounded-xl bg-orange-100 text-[#ff7824] font-bold text-xs hover:bg-orange-200 transition-colors cursor-pointer inline-flex items-center gap-1.5"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Reset Filters</span>
                            </button>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Table Footer Summary */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
                  <span>Showing <strong>{filteredInquiries.length}</strong> of {clientInquiries.length} active contact form inquiries</span>
                  <span className="text-orange-600 font-semibold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Sales Desk SLA: Response within 30 mins
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 3. DEFAULT DASHBOARD OVERVIEW VIEW                                        */}
          {/* ========================================================================= */}
          {viewMode === "overview" && (
            <>
              {/* Quick Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {/* Metric 1: Active Consignments */}
                <div
                  onClick={() => setViewMode("consignments")}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-blue-400 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Active In Transit
                    </span>
                    <span className="text-2xl font-black text-slate-900 leading-tight">
                      {clientShipments.length} Shipments
                    </span>
                    <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                      <TrendingUp className="w-3 h-3" /> All on schedule
                    </span>
                  </div>
                </div>

                {/* Metric 2: Final Rate Quotations */}
                <div
                  onClick={() => setViewMode("quotations")}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-orange-400 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#ff7824] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Final Quotations
                    </span>
                    <span className="text-2xl font-black text-slate-900 leading-tight">
                      {quotations.filter((q) => q.status === "Ready to Finalize").length} Action Needed
                    </span>
                    <span className="text-[11px] text-[#ff7824] font-semibold mt-0.5 block">
                      {quotations.length} Active proposals
                    </span>
                  </div>
                </div>

                {/* Metric 3: Commercial Invoices & Billing */}
                <div
                  onClick={() => setViewMode("invoices")}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4 cursor-pointer hover:border-emerald-400 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Receipt className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Freight Invoices
                    </span>
                    <span className="text-2xl font-black text-slate-900 leading-tight">
                      ${invoices
                        .filter((i) => i.status === "Payment Due" || i.status === "Overdue")
                        .reduce((acc, i) => acc + i.amount, 0)
                        .toLocaleString()}{" "}
                      <span className="text-xs font-normal text-slate-400">Due</span>
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">
                      {invoices.length} Total registered bills
                    </span>
                  </div>
                </div>

                {/* Metric 4: Customs Brokerage Clearance */}
                <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Customs Status
                    </span>
                    <span className="text-2xl font-black text-slate-900 leading-tight">
                      100% Cleared
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5 block">
                      Pre-screened automated
                    </span>
                  </div>
                </div>
              </div>

              {/* Status Notice Toast / Alert */}
              {statusNotice && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-semibold flex items-center justify-between gap-3 shadow-xs animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>{statusNotice.message}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStatusNotice(null)}
                    className="text-emerald-700 hover:text-emerald-950 p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* ========================================================================= */}
              {/* REQUESTED CARD 1: FINAL QUOTATION (USER CAN FINALIZE JUST WITH BUTTON)   */}
              {/* ========================================================================= */}
              <FinalQuotationCard
                quotations={quotations}
                onFinalize={handleFinalizeQuote}
                finalizingQuoteId={finalizingQuoteId}
                onViewDetails={(q) => setSelectedQuotation(q)}
                onTrackWaybill={(code) => handleOpenTracker(code)}
                onOpenFullTable={() => setViewMode("quotations")}
              />

              {/* ========================================================================= */}
              {/* REQUESTED CARD 2: USER COMMERCIAL INVOICES & BILLING                      */}
              {/* ========================================================================= */}
              <InvoicesCard
                invoices={invoices}
                onViewInvoice={(inv) => setSelectedInvoice(inv)}
                onPayNow={handlePayInvoice}
                payingInvoiceId={payingInvoiceId}
                onOpenFullTable={() => setViewMode("invoices")}
              />

              {/* Table Card 1: Live Active Consignments Overview */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold uppercase tracking-wider">
                        Table 1
                      </span>
                      <h2 className="text-lg sm:text-xl font-black text-[#0a1633] tracking-tight">
                        Live Cargo Waybills & Consignments
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Active cargo shipments in transit. Click Track Now to inspect gateway GPS telematics.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetFilters();
                        setViewMode("consignments");
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <ListFilter className="w-3.5 h-3.5" />
                      <span>Open Full Waybills Table ({clientShipments.length})</span>
                    </button>
                  </div>
                </div>

                {/* Table 1 Data Grid */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Waybill #</th>
                        <th className="py-3 px-4">Route & Mode</th>
                        <th className="py-3 px-4">Cargo Weight</th>
                        <th className="py-3 px-4">Status & ETA</th>
                        <th className="py-3 px-4">Customs</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {clientShipments.slice(0, 3).map((shipment) => (
                        <tr
                          key={shipment.id}
                          className="hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="py-3.5 px-4 font-mono font-bold text-[#0a1633]">
                            {shipment.id}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-900">
                              {shipment.origin} → {shipment.destination}
                            </div>
                            <div className="text-xs text-slate-500">
                              {shipment.mode}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-medium text-slate-600">
                            {shipment.weight}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-emerald-500" />
                              <span className="font-bold text-slate-900">
                                {shipment.status}
                              </span>
                            </div>
                            <span className="text-xs text-slate-500">
                              ETA: {shipment.eta}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                shipment.customs === "Cleared"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {shipment.customs}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => handleOpenTracker(shipment.id)}
                              className="px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#ff7824] font-bold text-xs transition-colors cursor-pointer"
                            >
                              Track Now
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table Card 2: Recent Freight Inquiries (SEPARATE DEDICATED TABLE) */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#ff7824] text-[11px] font-bold uppercase tracking-wider">
                        Table 2
                      </span>
                      <h2 className="text-lg sm:text-xl font-black text-[#0a1633] tracking-tight">
                        Recent Freight Inquiries
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Customer messages submitted via the &quot;Send us a message&quot; contact form. Maintained separately from active consignments.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        resetFilters();
                        setViewMode("quotes");
                      }}
                      className="px-4 py-2 rounded-xl bg-[#ff7824] hover:bg-[#e06516] text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <ListFilter className="w-3.5 h-3.5" />
                      <span>Open Full Inquiries Table ({clientInquiries.length})</span>
                    </button>

                    <Link
                      href="/contact#contact-form"
                      className="text-xs font-bold text-[#ff7824] hover:underline flex items-center gap-1 ml-2"
                    >
                      <span>New Inquiry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Table 2 Data Grid (Separate Table for Inquiries) */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Inquiry ID</th>
                        <th className="py-3 px-4">Sender & Company</th>
                        <th className="py-3 px-4">Route (From → To)</th>
                        <th className="py-3 px-4">Service & Type</th>
                        <th className="py-3 px-4">Cargo Note / Message</th>
                        <th className="py-3 px-4">Desk Status</th>
                        <th className="py-3 px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {clientInquiries.slice(0, 3).map((inq) => (
                        <tr
                          key={inq.id}
                          className="hover:bg-slate-50/80 transition-colors"
                        >
                          <td className="py-3.5 px-4 font-mono font-bold text-[#0a1633]">
                            {inq.id}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-semibold text-slate-900">
                              {inq.fullName}
                            </div>
                            <div className="text-xs text-slate-500">
                              {inq.company}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 text-xs font-medium text-slate-800 whitespace-nowrap">
                            <div>{inq.shippingFrom}</div>
                            <div className="text-slate-400 mt-0.5">→ {inq.shippingTo}</div>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <div className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                              {getModeIcon(inq.serviceNeeded)}
                              <span>{inq.serviceNeeded}</span>
                            </div>
                            <span className="text-[11px] text-slate-500 block mt-0.5">
                              {inq.shipmentType}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 max-w-xs">
                            <p className="text-xs text-slate-600 truncate bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                              &ldquo;{inq.message}&rdquo;
                            </p>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                inq.status.includes("Contacting")
                                  ? "bg-orange-100 text-[#ff7824]"
                                  : inq.status.includes("Proposal")
                                  ? "bg-emerald-100 text-emerald-800"
                                  : inq.status.includes("Assigned")
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {inq.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedInquiry(inq)}
                              className="px-3 py-1.5 rounded-lg bg-[#0a1633] hover:bg-[#122452] text-white font-bold text-xs transition-colors cursor-pointer inline-flex items-center gap-1"
                            >
                              <span>View Form</span>
                              <ExternalLink className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Coordinator Support Desk Card */}
              <div
                className="text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, #072562 0%, #0d388e 35%, #134db8 65%, #185ecf 100%)",
                }}
              >
                {/* Diagonal Orange Semicircles (0.10 transparent) */}
                {/* 1. Bottom-Left Diagonal Semicircle */}
                <div className="absolute -bottom-12 -left-12 sm:-bottom-14 sm:-left-14 w-36 sm:w-44 h-36 sm:h-44 rounded-full bg-[#ff7824]/[0.10] border border-[#ff7824]/15 pointer-events-none z-0" />

                {/* 2. Top-Right Diagonal Semicircle */}
                <div className="absolute -top-12 -right-12 sm:-top-14 sm:-right-14 w-36 sm:w-44 h-36 sm:h-44 rounded-full bg-[#ff7824]/[0.10] border border-[#ff7824]/15 pointer-events-none z-0" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-orange-400 block">
                      Dedicated Account Coordinator
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white">
                      Sarah Jenkins
                    </h3>
                    <p className="text-xs text-blue-200/80">
                      Senior Air & Ocean Operations Desk • Priority 24/7 Client Support
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-blue-100 pt-1">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-orange-400" />
                        +1 (800) 555-0142 ext 402
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-orange-400" />
                        sarah.jenkins@easyflylogistics.com
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-orange-400" />
                        Active Now (Direct Desk)
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href="mailto:hello@easyflylogistics.com"
                      className="px-5 py-3 bg-white text-[#0a1633] hover:bg-slate-100 rounded-xl text-xs font-extrabold transition-all text-center block shadow-md"
                    >
                      Contact Desk Direct
                    </a>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />

      {/* Shipment Tracker Modal */}
      <ShipmentTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        initialCode={selectedTrackingCode || "EF-20418"}
      />

      {/* Contact Form Inquiry Modal matching the user's screenshot */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-t-4 border-[#ff7824] relative max-h-[90vh] overflow-y-auto space-y-6">
            <button
              type="button"
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-[#ff7824] text-xs font-bold uppercase tracking-wider">
                CONTACT FORM SUBMISSION • {selectedInquiry.id}
              </span>
              <h2 className="text-2xl font-black text-[#0a1633] tracking-tight mt-2">
                Send us a message
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Fields marked with a star are required. We&apos;ll take it from here.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Full name *</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <User className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{selectedInquiry.fullName}</span>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Work email *</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="truncate">{selectedInquiry.email}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Phone number</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{selectedInquiry.phone}</span>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Company</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <Building className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{selectedInquiry.company}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Service needed *</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    {getModeIcon(selectedInquiry.serviceNeeded)}
                    <span>{selectedInquiry.serviceNeeded}</span>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Shipment type</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <Plane className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{selectedInquiry.shipmentType}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Shipping from</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{selectedInquiry.shippingFrom}</span>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Shipping to</label>
                  <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium">
                    <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>{selectedInquiry.shippingTo}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">How can we help? *</label>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 leading-relaxed min-h-[90px]">
                  {selectedInquiry.message}
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-600">
                <span className="w-4 h-4 rounded bg-[#ff7824] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
                <span>I agree to be contacted about my request. Read our Privacy Policy.</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-orange-50 border border-orange-200/80 flex items-center justify-between text-xs text-orange-950 font-semibold">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#ff7824]" />
                  Status: {selectedInquiry.status}
                </span>
                <span className="text-[11px] text-orange-800">
                  Desk SLA: Reach out in &lt;30 mins
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 font-bold text-xs cursor-pointer transition-colors"
              >
                Close
              </button>

              <a
                href={`mailto:hello@easyflylogistics.com?subject=Inquiry%20${selectedInquiry.id}%20Follow-up`}
                className="px-5 py-2.5 rounded-xl btn-orange-glow text-white font-bold text-xs cursor-pointer transition-all"
              >
                Follow up with Desk
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Commercial Freight Invoice Modal */}
      {selectedInvoice && (
        <InvoiceModal
          invoice={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          onPayNow={handlePayInvoice}
          isPaying={payingInvoiceId === selectedInvoice.id}
        />
      )}

      {/* Commercial Rate Quotation Specification Modal */}
      {selectedQuotation && (
        <QuotationModal
          quotation={selectedQuotation}
          onClose={() => setSelectedQuotation(null)}
          onFinalize={handleFinalizeQuote}
          isFinalizing={finalizingQuoteId === selectedQuotation.id}
        />
      )}
    </div>
  );
}
