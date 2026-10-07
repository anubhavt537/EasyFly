export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface TrustedCompany {
  name: string;
  tagline?: string;
  logoSvgName: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  badge?: string;
  tag: string;
  iconName: string;
  href: string;
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
  highlight?: string;
}

export interface NetworkStat {
  value: string;
  label: string;
  detail?: string;
  icon: string;
}

export interface NetworkGateway {
  name: string;
  country: string;
  code: string;
  coordinates: { x: number; y: number }; // percentage on map
  type: "hub" | "gateway";
  weeklyFlights?: number;
  seaPort?: boolean;
}

export interface ValuePillar {
  title: string;
  description: string;
  icon: string;
}

export interface TestimonialData {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  avatarUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  categoryTheme?: string;
  readTime: string;
  date: string;
  slug: string;
  snippet?: string;
  visualType: "air" | "cold-chain" | "customs" | "ocean" | "last-mile" | "warehousing" | "ocean-air";
  author?: {
    name: string;
    role?: string;
    avatarId?: number;
  };
}

export interface ShipmentData {
  trackingNumber: string;
  origin: string;
  destination: string;
  status: "In transit" | "Customs cleared" | "Delivered" | "Out for delivery";
  eta: string;
  carrier: string;
  mode: string;
  serviceType: string;
  weight: string;
  lastUpdated: string;
  checkpoints: {
    title: string;
    location: string;
    timestamp: string;
    completed: boolean;
    current?: boolean;
  }[];
}

export interface QuoteFormData {
  fullName: string;
  workEmail: string;
  service: string;
  shippingFrom: string;
  shippingTo: string;
  weight?: string;
  notes?: string;
}

export interface QuoteSubmissionResult {
  success: boolean;
  message: string;
  quoteId?: string;
  errors?: Record<string, string>;
}
