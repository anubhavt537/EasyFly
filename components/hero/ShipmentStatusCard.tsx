import { Plane, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";

export function ShipmentStatusCard() {
  return (
    <div className="relative bg-white text-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xl border border-slate-100 max-w-sm w-full animate-float">
      {/* Top row: Brand & ID */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-orange-500 flex items-center justify-center text-white">
            <Plane className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider block">
              EasyFly Cargo
            </span>
            <span className="text-sm font-extrabold font-mono text-slate-900 tracking-wide">
              EF-20418
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          In transit
        </span>
      </div>

      {/* Route: Rotterdam to Chicago */}
      <div className="py-3">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
          <span>Rotterdam</span>
          <span className="text-slate-400">→</span>
          <span>Chicago</span>
        </div>

        {/* Visual progress bar */}
        <div className="relative w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
            style={{ width: "68%" }}
          />
        </div>
      </div>

      {/* Meta indicators */}
      <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
        <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <div>
            <span className="text-[10px] text-slate-400 block leading-none">
              ETA
            </span>
            <span className="font-bold text-slate-800">2 days</span>
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-2 flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <div>
            <span className="text-[10px] text-slate-400 block leading-none">
              Customs
            </span>
            <span className="font-bold text-slate-800">Cleared</span>
          </div>
        </div>
      </div>

      {/* Stat badge attached */}
      <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
        <span className="text-slate-500 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-emerald-500" />
          On-time delivery SLA
        </span>
        <span className="font-bold text-slate-900">99.2%</span>
      </div>
    </div>
  );
}
