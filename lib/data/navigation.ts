import { NavItem } from "@/lib/types";

export const TOP_BAR_DATA = {
  supportPhone: "9354825413",
  supportEmail: "hello@efgexpress.com",
  supportAddress:
    "A-116, Urbtech Trade Centre, Sector 132, Noida, Uttar Pradesh – 201304",
  supportAvailability: "24/7 Support",
  trackActionLabel: "Track a shipment",
  trackActionHref: "#track",
};

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Dashboard", href: "/dashboard" },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Client Portal", href: "/dashboard" },
    { label: "Careers", href: "/about#careers" },
    { label: "Sustainability", href: "/about#sustainability" },
    { label: "Press", href: "/about#press" },
  ],
  services: [
    { label: "Air Freight", href: "/services#air-freight" },
    { label: "Ocean Freight", href: "/services#ocean-freight" },
    { label: "Road & Rail", href: "/services#road-rail" },
    { label: "Warehousing", href: "/services#warehousing" },
    { label: "Customs", href: "/services#customs" },
  ],
  industries: [
    { label: "E-commerce", href: "/industries" },
    { label: "Healthcare", href: "/industries" },
    { label: "Automotive", href: "/industries" },
    { label: "Cold Chain", href: "/industries" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
};
