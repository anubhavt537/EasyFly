import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-[#071a40] text-slate-300 overflow-hidden">
      {/* 1. Top Multi-Crest Wavy Transition */}
      <div className="w-full overflow-hidden leading-none bg-white -mb-1 relative z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          className="w-full h-6 sm:h-8 lg:h-10 block text-[#071a40]"
          preserveAspectRatio="none"
          fill="#071a40"
        >
          <path d="M 0 46 L 55 46 C 105 46, 130 16, 180 16 C 230 16, 255 46, 305 46 L 415 46 C 465 46, 490 16, 540 16 C 590 16, 615 46, 665 46 L 775 46 C 825 46, 850 16, 900 16 C 950 16, 975 46, 1025 46 L 1135 46 C 1185 46, 1210 16, 1260 16 C 1310 16, 1335 46, 1385 46 L 1440 46 L 1440 62 L 0 62 Z" />
        </svg>
      </div>

      {/* 2. Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9 pb-9 sm:pb-11 bg-[#071a40]">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 lg:gap-6 xl:gap-8">
          {/* Brand Column (Left) */}
          <div className="w-full lg:w-[310px] shrink-0 space-y-4">
            <Logo variant="light" size="lg" />
            <p className="text-[#9cb0cb] text-[14.5px] sm:text-[15px] leading-relaxed max-w-sm">
              Simple, transparent freight for ambitious businesses. Air, ocean
              and road, all in one place, with real people behind every shipment.
            </p>

            {/* Circular Social Icons (f, in, x, ig) */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:border-[#FF7824] hover:text-[#FF7824] flex items-center justify-center text-xs font-bold text-slate-100 transition-all hover:scale-105"
                aria-label="EasyFly on Facebook"
              >
                f
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:border-[#FF7824] hover:text-[#FF7824] flex items-center justify-center text-xs font-bold text-slate-100 transition-all hover:scale-105"
                aria-label="EasyFly on LinkedIn"
              >
                in
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:border-[#FF7824] hover:text-[#FF7824] flex items-center justify-center text-xs font-bold text-slate-100 transition-all hover:scale-105"
                aria-label="EasyFly on X"
              >
                x
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:border-[#FF7824] hover:text-[#FF7824] flex items-center justify-center text-xs font-bold text-slate-100 transition-all hover:scale-105"
                aria-label="EasyFly on Instagram"
              >
                ig
              </a>
            </div>
          </div>

          {/* Links Columns (Company, Services, Industries) */}
          <div className="flex-1 flex flex-wrap sm:flex-nowrap justify-between gap-6 sm:gap-8 lg:gap-10 max-w-[500px]">
            {/* Company Links */}
            <div>
              <h4 className="text-[16px] sm:text-[17px] font-bold text-white tracking-wide">
                Company
              </h4>
              <div className="w-7 h-[3px] bg-[#FF7824] rounded-full mt-1.5 mb-3" />
              <ul className="space-y-2.5 sm:space-y-3 text-[14.5px] sm:text-[15px]">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#9cb0cb] hover:text-white transition-colors block font-normal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-[16px] sm:text-[17px] font-bold text-white tracking-wide">
                Services
              </h4>
              <div className="w-7 h-[3px] bg-[#FF7824] rounded-full mt-1.5 mb-3" />
              <ul className="space-y-2.5 sm:space-y-3 text-[14.5px] sm:text-[15px]">
                {FOOTER_LINKS.services.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#9cb0cb] hover:text-white transition-colors block font-normal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries Links */}
            <div>
              <h4 className="text-[16px] sm:text-[17px] font-bold text-white tracking-wide">
                Industries
              </h4>
              <div className="w-7 h-[3px] bg-[#FF7824] rounded-full mt-1.5 mb-3" />
              <ul className="space-y-2.5 sm:space-y-3 text-[14.5px] sm:text-[15px]">
                {FOOTER_LINKS.industries.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#9cb0cb] hover:text-white transition-colors block font-normal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stay in the loop / Newsletter */}
          <div className="w-full lg:w-[280px] xl:w-[300px] shrink-0">
            <h4 className="text-[16px] sm:text-[17px] font-bold text-white tracking-wide">
              Stay in the loop
            </h4>
            <div className="w-7 h-[3px] bg-[#FF7824] rounded-full mt-1.5 mb-3" />
            <p className="text-[14px] sm:text-[14.5px] text-[#9cb0cb] mb-3 whitespace-nowrap">
              Freight news, tips and rate alerts.
            </p>
            <NewsletterForm />
            <div className="flex items-start gap-2 text-[13.5px] text-[#9cb0cb] pt-3.5">
              <MapPin className="w-4 h-4 text-[#FF7824] fill-[#FF7824] shrink-0 mt-0.5" />
              <span>A-116, Urbtech Trade Centre, Sector 132, Noida, Uttar Pradesh – 201304</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Copyright & Legal Line */}
      <div className="border-t border-white/10 py-5 text-[13px] text-[#7890b2] bg-[#071a40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2026 EasyFly Logistics. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[#7890b2]">
            <Link href="/privacy" className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-slate-200 transition-colors">
              Terms of Service
            </Link>
            <span>·</span>
            <Link href="/cookies" className="hover:text-slate-200 transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
