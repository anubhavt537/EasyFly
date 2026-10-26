import type { Metadata, Viewport } from "next";
import { ClientProviders } from "@/components/providers/ClientProviders";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0a1633",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "EasyFly Logistics | Global Freight Made Simple",
  description:
    "EasyFly brings air, ocean and road freight into one simple logistics platform with live tracking, upfront pricing and real people who pick up the phone.",
  keywords: [
    "freight forwarding",
    "air freight",
    "ocean freight",
    "intermodal road rail",
    "warehousing",
    "customs brokerage",
    "live cargo tracking",
    "EasyFly logistics",
    "supply chain management",
  ],
  authors: [{ name: "EasyFly Logistics Ltd." }],
  creator: "EasyFly Logistics",
  publisher: "EasyFly Logistics",
  metadataBase: new URL("https://easyflylogistics.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EasyFly Logistics | Global Freight Made Simple",
    description:
      "Move anything, anywhere, the easy way. Upfront pricing, live telematics tracking, and 24/7 dedicated human freight coordinators.",
    url: "https://easyflylogistics.com",
    siteName: "EasyFly Logistics",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EasyFly Logistics | Global Freight Made Simple",
    description:
      "Move anything, anywhere, the easy way. Upfront pricing, live tracking, and dedicated freight specialists.",
    creator: "@EasyFlyLogistics",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-800 antialiased selection:bg-orange-500 selection:text-white">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
