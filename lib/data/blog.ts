import { BlogPost } from "@/lib/types";

export const FEATURED_POST: BlogPost = {
  id: "ocean-vs-air-2026",
  title: "Ocean vs air in 2026: choosing the right mode for your cargo",
  category: "OCEAN & AIR",
  categoryTheme: "orange",
  readTime: "9 min read",
  date: "Sep 24, 2026",
  slug: "ocean-vs-air-2026",
  snippet:
    "Rates, transit times and carbon footprint compared, plus a simple framework for deciding.",
  visualType: "ocean-air",
  author: {
    name: "Priya Nair",
    avatarId: 2,
  },
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "cut-air-freight-costs",
    title: "5 ways to cut air freight costs without slowing down",
    category: "AIR FREIGHT",
    categoryTheme: "sky",
    readTime: "6 min read",
    date: "Sep 18, 2026",
    slug: "cut-air-freight-costs",
    snippet:
      "Smart consolidation, off-peak lanes and the surcharge traps to avoid.",
    visualType: "air",
    author: {
      name: "Priya Nair",
      avatarId: 2,
    },
  },
  {
    id: "inside-modern-cold-chain",
    title: "Inside the modern cold chain: keeping it -18°C",
    category: "COLD CHAIN",
    categoryTheme: "cyan",
    readTime: "8 min read",
    date: "Sep 09, 2026",
    slug: "inside-modern-cold-chain",
    snippet:
      "How real-time sensors and smarter packaging keep perishables perfect.",
    visualType: "cold-chain",
    author: {
      name: "David Okafor",
      avatarId: 1,
    },
  },
  {
    id: "first-time-importers-customs-checklist",
    title: "A first-time importer’s customs checklist",
    category: "CUSTOMS",
    categoryTheme: "orange",
    readTime: "5 min read",
    date: "Aug 27, 2026",
    slug: "first-time-importers-customs-checklist",
    snippet:
      "The documents, codes and deadlines every new importer needs to know.",
    visualType: "customs",
    author: {
      name: "Elena Marsh",
      avatarId: 0,
    },
  },
  {
    id: "last-mile-delivery-micro-hubs",
    title: "Last-mile delivery: the rise of micro-hubs",
    category: "LAST-MILE",
    categoryTheme: "sky",
    readTime: "7 min read",
    date: "Aug 20, 2026",
    slug: "last-mile-delivery-micro-hubs",
    snippet:
      "Why retailers are shifting to neighbourhood hubs for same-day speed.",
    visualType: "last-mile",
    author: {
      name: "Tom Bellini",
      avatarId: 3,
    },
  },
  {
    id: "warehouse-automation-roi",
    title: "Warehouse automation: what actually pays off",
    category: "WAREHOUSING",
    categoryTheme: "orange",
    readTime: "8 min read",
    date: "Aug 12, 2026",
    slug: "warehouse-automation-roi",
    snippet:
      "Robots, sensors and software: separating the hype from the ROI.",
    visualType: "warehousing",
    author: {
      name: "David Okafor",
      avatarId: 1,
    },
  },
  {
    id: "port-congestion-bottleneck",
    title: "Port congestion: how to plan around the next bottleneck",
    category: "OCEAN FREIGHT",
    categoryTheme: "sky",
    readTime: "6 min read",
    date: "Aug 03, 2026",
    slug: "port-congestion-bottleneck",
    snippet:
      "Congestion isn’t going away. Here’s how to build slack into your plan.",
    visualType: "ocean",
    author: {
      name: "Tom Bellini",
      avatarId: 3,
    },
  },
];

export const BLOG_CATEGORIES = [
  { name: "All posts", count: 24 },
  { name: "Air Freight", count: 12 },
  { name: "Ocean Freight", count: 9 },
  { name: "Cold Chain", count: 7 },
  { name: "Customs", count: 11 },
  { name: "Warehousing", count: 6 },
  { name: "Last-Mile", count: 8 },
  { name: "Industry News", count: 14 },
];

export const POPULAR_READS = [
  {
    num: "01",
    title: "How to read a bill of lading in 5 minutes",
    date: "Aug 30, 2026",
    slug: "cut-air-freight-costs",
  },
  {
    num: "02",
    title: "Peak-season shipping: book early, save big",
    date: "Aug 14, 2026",
    slug: "inside-modern-cold-chain",
  },
  {
    num: "03",
    title: "Incoterms 2020 made simple",
    date: "Jul 28, 2026",
    slug: "first-time-importers-customs-checklist",
  },
];

export const POPULAR_TAGS = [
  "Incoterms",
  "Peak season",
  "Reefer",
  "Duties",
  "eCommerce",
  "Rates",
  "Sustainability",
  "Tracking",
];
