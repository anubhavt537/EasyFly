import { NetworkGateway, NetworkStat, ValuePillar } from "@/lib/types";

export const NETWORK_STATS: NetworkStat[] = [
  {
    value: "120+",
    label: "Countries served",
    detail: "Global operational coverage across all six continents",
    icon: "globe",
  },
  {
    value: "850k",
    label: "Shipments a year",
    detail: "High-volume precision across air, ocean, and ground",
    icon: "package",
  },
  {
    value: "99.2%",
    label: "On-time delivery",
    detail: "Industry-leading SLA fulfillment and route optimization",
    icon: "clock-check",
  },
  {
    value: "24/7",
    label: "Live human support",
    detail: "Direct phone and chat line to dedicated freight handlers",
    icon: "headphones",
  },
];

export const NETWORK_GATEWAYS: NetworkGateway[] = [
  {
    name: "New York",
    country: "USA",
    code: "JFK",
    coordinates: { x: 28, y: 35 },
    type: "hub",
    weeklyFlights: 140,
    seaPort: true,
  },
  {
    name: "Los Angeles",
    country: "USA",
    code: "LAX",
    coordinates: { x: 18, y: 38 },
    type: "hub",
    weeklyFlights: 120,
    seaPort: true,
  },
  {
    name: "London",
    country: "United Kingdom",
    code: "LHR",
    coordinates: { x: 48, y: 28 },
    type: "hub",
    weeklyFlights: 180,
    seaPort: true,
  },
  {
    name: "Rotterdam",
    country: "Netherlands",
    code: "RTM",
    coordinates: { x: 50, y: 27 },
    type: "hub",
    weeklyFlights: 95,
    seaPort: true,
  },
  {
    name: "Dubai",
    country: "UAE",
    code: "DXB",
    coordinates: { x: 62, y: 42 },
    type: "hub",
    weeklyFlights: 210,
    seaPort: true,
  },
  {
    name: "Shanghai",
    country: "China",
    code: "PVG",
    coordinates: { x: 79, y: 40 },
    type: "hub",
    weeklyFlights: 260,
    seaPort: true,
  },
  {
    name: "Singapore",
    country: "Singapore",
    code: "SIN",
    coordinates: { x: 75, y: 56 },
    type: "hub",
    weeklyFlights: 195,
    seaPort: true,
  },
  {
    name: "Sydney",
    country: "Australia",
    code: "SYD",
    coordinates: { x: 88, y: 76 },
    type: "gateway",
    weeklyFlights: 85,
    seaPort: true,
  },
  {
    name: "São Paulo",
    country: "Brazil",
    code: "GRU",
    coordinates: { x: 35, y: 70 },
    type: "gateway",
    weeklyFlights: 60,
    seaPort: true,
  },
  {
    name: "Johannesburg",
    country: "South Africa",
    code: "JNB",
    coordinates: { x: 55, y: 72 },
    type: "gateway",
    weeklyFlights: 55,
    seaPort: true,
  },
];

export const WHY_EASYFLY_PILLARS: ValuePillar[] = [
  {
    title: "Quotes in under an hour",
    description: "Instant, itemised pricing with no hidden surcharges.",
    icon: "zap",
  },
  {
    title: "See it move, in real time",
    description: "A live map and proactive alerts from door to door.",
    icon: "map-pin",
  },
  {
    title: "Fully insured & compliant",
    description: "Cargo cover, customs expertise and ISO-certified processes.",
    icon: "shield-check",
  },
  {
    title: "A human who answers",
    description: "Your own dedicated account manager, 24 hours a day.",
    icon: "user-check",
  },
];
