import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { HeroTrackingBar } from "@/components/hero/HeroTrackingBar";
import { TrustedCompanies } from "@/components/sections/TrustedCompanies";
import { Services } from "@/components/services/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { GlobalNetwork } from "@/components/sections/GlobalNetwork";
import { WhyEasyFly } from "@/components/sections/WhyEasyFly";
import { Testimonial } from "@/components/sections/Testimonial";
import { BlogSection } from "@/components/sections/BlogSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1 & 2. Top Support Bar + Main Navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 3. Hero Section with Globe Visual & Headline */}
        <Hero />

        {/* 4. Standalone Quick Quote & Tracking Section (50% overlapping Hero bottom) */}
        <HeroTrackingBar />

        {/* 5. Trusted Companies */}
        <TrustedCompanies />

        {/* 7. Services Section (Air, Ocean, Road & Rail, Warehousing, Last-Mile, Customs) */}
        <Services />

        {/* 8. How It Works (Four steps to delivered) */}
        <HowItWorks />

        {/* 9 & 10. Global Network Map & Statistics (120+, 850k, 99.2%, 24/7) */}
        <GlobalNetwork />

        {/* 11 & 12. EasyFly Hub Warehouse Visual & Why EasyFly Friction-Free Pillars */}
        <WhyEasyFly />

        {/* 13. Customer Testimonial (Marcus Reid, Northwind Retail) */}
        <Testimonial />

        {/* 14. Blog / Insights from the freight floor */}
        <BlogSection />

        {/* 15. Final Quote CTA & Full Interactive Form */}
        <FinalCTA />
      </main>

      {/* 16. Footer with navigation, newsletter, legal and address */}
      <Footer />
    </div>
  );
}
