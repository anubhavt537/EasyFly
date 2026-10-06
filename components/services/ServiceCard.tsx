import Link from "next/link";
import { ArrowRight, Plane, Ship, Truck, Warehouse, MapPin, ShieldCheck } from "lucide-react";
import { ServiceItem } from "@/lib/types";
import { ServiceIllustration } from "@/components/services/ServiceCardIllustrations";

interface ServiceCardProps {
  service: ServiceItem;
}

function getServiceIcon(id: string) {
  switch (id) {
    case "air-freight":
      return <Plane className="w-5 h-5 text-white" />;
    case "ocean-freight":
      return <Ship className="w-5 h-5 text-white" />;
    case "road-rail":
      return <Truck className="w-5 h-5 text-white" />;
    case "warehousing":
      return <Warehouse className="w-5 h-5 text-white" />;
    case "last-mile-delivery":
      return <MapPin className="w-5 h-5 text-white" />;
    case "customs-brokerage":
      return <ShieldCheck className="w-5 h-5 text-white" />;
    default:
      return <Plane className="w-5 h-5 text-white" />;
  }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group bg-white rounded-[24px] border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Top Graphic Illustration Container with Floating Icon Badge */}
        <div className="relative">
          <ServiceIllustration type={service.id} />

          {/* Floating Orange Icon Badge */}
          <div className="absolute -bottom-5 left-5 w-11 h-11 rounded-2xl bg-[#FD7D20] text-white flex items-center justify-center shadow-lg shadow-[#FD7D20]/25 group-hover:scale-105 transition-transform z-20">
            {getServiceIcon(service.id)}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 pt-8">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#FD7D20] transition-colors">
            {service.title}
          </h3>
          <p className="mt-2 text-[13px] text-slate-500 leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      {/* Card Action Link */}
      <div className="px-6 pb-6 pt-0">
        <Link
          href={service.href}
          className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#FD7D20] group-hover:text-orange-600 transition-colors focus:outline-none"
        >
          <span>Learn more</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
