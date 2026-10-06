import { ShipmentData } from "@/lib/types";

export const SAMPLE_SHIPMENTS: Record<string, ShipmentData> = {
  "EF-20418": {
    trackingNumber: "EF-20418",
    origin: "Rotterdam, Netherlands (RTM)",
    destination: "Chicago, IL, United States (ORD)",
    status: "In transit",
    eta: "2 days",
    carrier: "EasyFly Air Cargo EF-942",
    mode: "Intermodal Priority Air",
    serviceType: "Air Freight Priority",
    weight: "250 kg",
    lastUpdated: "Just now (Automated Telematics)",
    checkpoints: [
      {
        title: "Order Booked & Cleared for Pickup",
        location: "Rotterdam Logistics Park",
        timestamp: "Sep 29, 2026 · 08:30 CEST",
        completed: true,
      },
      {
        title: "Export Customs Cleared",
        location: "Port of Rotterdam Customs Desk",
        timestamp: "Sep 30, 2026 · 14:15 CEST",
        completed: true,
      },
      {
        title: "Cargo Loaded & In Transit",
        location: "Transatlantic Flight Hold EF-942",
        timestamp: "Oct 01, 2026 · 01:10 UTC",
        completed: true,
        current: true,
      },
      {
        title: "Import Processing & Customs Clearance",
        location: "Chicago O'Hare Bonded Warehouse (ORD)",
        timestamp: "Estimated Oct 02, 2026 · 11:00 CDT",
        completed: false,
      },
      {
        title: "Final Last-Mile Dispatch",
        location: "Chicago Distribution Center",
        timestamp: "Estimated Oct 03, 2026 · 16:00 CDT",
        completed: false,
      },
    ],
  },
  "EF-88102": {
    trackingNumber: "EF-88102",
    origin: "Shanghai, China (PVG)",
    destination: "London, UK (LHR)",
    status: "Customs cleared",
    eta: "Tomorrow",
    carrier: "EasyFly Express EF-108",
    mode: "Direct Air Cargo",
    serviceType: "Air Freight Express",
    weight: "480 kg",
    lastUpdated: "12 mins ago",
    checkpoints: [
      {
        title: "Cargo Accepted at PVG Hub",
        location: "Shanghai Pudong Gateway",
        timestamp: "Sep 28, 2026 · 19:00 CST",
        completed: true,
      },
      {
        title: "Arrived at London Gateway",
        location: "London Heathrow Cargo Center",
        timestamp: "Sep 30, 2026 · 22:40 BST",
        completed: true,
      },
      {
        title: "Import Customs Cleared",
        location: "HM Revenue & Customs Bonded Desk",
        timestamp: "Oct 01, 2026 · 02:15 BST",
        completed: true,
        current: true,
      },
      {
        title: "Out for Final Delivery",
        location: "Central London Courier Route",
        timestamp: "Estimated Oct 02, 2026",
        completed: false,
      },
    ],
  },
  "EF-51920": {
    trackingNumber: "EF-51920",
    origin: "Hamburg, Germany",
    destination: "New York, USA (JFK)",
    status: "Delivered",
    eta: "Delivered",
    carrier: "EasyFly Ocean & Road",
    mode: "Ocean FCL Container",
    serviceType: "Ocean Freight Direct",
    weight: "12,400 kg",
    lastUpdated: "Yesterday · 16:45 EDT",
    checkpoints: [
      {
        title: "Vessel Discharged",
        location: "Port of New York & New Jersey",
        timestamp: "Sep 27, 2026 · 10:00 EDT",
        completed: true,
      },
      {
        title: "Customs Inspection Cleared",
        location: "US Customs & Border Protection",
        timestamp: "Sep 28, 2026 · 14:20 EDT",
        completed: true,
      },
      {
        title: "Doorstep Delivery Signed",
        location: "Manhattan Distribution Hub",
        timestamp: "Sep 30, 2026 · 16:45 EDT",
        completed: true,
        current: true,
      },
    ],
  },
};

export function getShipmentByCode(code: string): ShipmentData | null {
  const normalized = code.trim().toUpperCase();
  if (SAMPLE_SHIPMENTS[normalized]) {
    return SAMPLE_SHIPMENTS[normalized];
  }
  // If user enters any code, provide a realistic dynamic shipment response
  if (normalized.length >= 4) {
    return {
      trackingNumber: normalized,
      origin: "Rotterdam, Netherlands",
      destination: "Chicago, IL, United States",
      status: "In transit",
      eta: "2 days",
      carrier: "EasyFly Air Cargo",
      mode: "Intermodal Priority Air",
      serviceType: "Air Freight Priority",
      weight: "250 kg",
      lastUpdated: "Just now",
      checkpoints: [
        {
          title: "Pickup Confirmed",
          location: "Regional Logistics Hub",
          timestamp: "Sep 30, 2026",
          completed: true,
        },
        {
          title: "Customs Cleared",
          location: "International Gateway",
          timestamp: "Oct 01, 2026",
          completed: true,
        },
        {
          title: "In Transit",
          location: "Air/Road Intermodal Network",
          timestamp: "Live update",
          completed: true,
          current: true,
        },
        {
          title: "Scheduled Doorstep Delivery",
          location: "Destination Facility",
          timestamp: "Oct 03, 2026",
          completed: false,
        },
      ],
    };
  }
  return null;
}
