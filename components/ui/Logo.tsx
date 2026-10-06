import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Logo({ variant = "dark", size = "md", className = "" }: LogoProps) {
  const isLight = variant === "light";
  const isLg = size === "lg" || size === "xl";

  return (
    <Link
      href="/"
      className={`inline-flex items-center ${isLg ? "gap-3.5" : "gap-2.5"} group transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7D20] rounded-lg ${className}`}
      aria-label="EasyFly Logistics - Return to homepage"
    >
      {/* Brand Icon: Origami Jet / Wing */}
      <div
        className={`relative ${
          isLg ? "w-12 h-12 rounded-xl shadow-lg" : "w-8 h-8 rounded-lg shadow-md"
        } bg-[#FD7D20] flex items-center justify-center shadow-[#FD7D20]/25 group-hover:scale-105 transition-transform`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${isLg ? "w-7 h-7" : "w-5 h-5"} text-white`}
        >
          <path
            d="M3 11.5L20 4L13 21L10 14L3 11.5Z"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <path
            d="M10 14L13 21L20 4L10 14Z"
            fill="#ffffff"
            fillOpacity="0.35"
          />
          <path
            d="M10 14L20 4"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-center">
          <span
            className={`${
              isLg ? "text-[26px] font-black" : "text-xl font-black"
            } tracking-tight ${isLight ? "text-white" : "text-[#0E2F6F]"}`}
          >
            EasyFly
          </span>
        </div>
        <span
          className={`${
            isLg ? "text-[11px] font-black tracking-[0.24em] mt-1" : "text-[9px] font-bold tracking-[0.22em] mt-0.5"
          } uppercase ${isLight ? "text-[#FF7824]" : "text-[#7380A4]"}`}
        >
          LOGISTICS
        </span>
      </div>
    </Link>
  );
}
