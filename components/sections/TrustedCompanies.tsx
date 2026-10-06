import { TRUSTED_COMPANIES } from "@/lib/data/companies";

export function TrustedCompanies() {
  return (
    <section className="pt-32 sm:pt-40 pb-16 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
          TRUSTED BY 2,400+ GROWING BUSINESSES WORLDWIDE
        </h2>

        {/* Company Logo Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-300">
          {TRUSTED_COMPANIES.map((company) => (
            <div
              key={company.name}
              className="flex items-center gap-2 group transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              {company.name === "NORTHWIND" && (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded bg-slate-800 flex items-center justify-center text-white text-[10px] font-black group-hover:bg-blue-600 transition-colors">
                    N
                  </div>
                  <span className="font-extrabold text-sm sm:text-base tracking-wider text-slate-700 group-hover:text-slate-900 transition-colors">
                    NORTHWIND
                  </span>
                </div>
              )}

              {company.name === "brightcart" && (
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600 group-hover:bg-orange-500 group-hover:scale-125 transition-all" />
                  <span className="font-bold text-sm sm:text-base tracking-tight text-slate-700 group-hover:text-slate-900 transition-colors">
                    brightcart
                  </span>
                </div>
              )}

              {company.name === "HELIX foods" && (
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-600 font-serif font-black text-base group-hover:text-emerald-600">
                    ▲
                  </span>
                  <span className="font-semibold text-sm sm:text-base tracking-normal text-slate-700 group-hover:text-slate-900 transition-colors">
                    <span className="font-bold">HELIX</span> foods
                  </span>
                </div>
              )}

              {company.name === "VOLTA" && (
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-700 font-bold text-base group-hover:text-amber-500">⚡</span>
                  <span className="font-black text-sm sm:text-base tracking-widest text-slate-700 group-hover:text-slate-900 transition-colors">
                    VOLTA
                  </span>
                </div>
              )}

              {company.name === "medacore" && (
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-700 font-bold text-base group-hover:text-cyan-600">+</span>
                  <span className="font-bold text-sm sm:text-base tracking-wide text-slate-700 group-hover:text-slate-900 transition-colors">
                    medacore
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
