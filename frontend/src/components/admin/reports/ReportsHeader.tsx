import { Link, useLocation } from "react-router-dom";
import { Download } from "lucide-react";
import { REPORT_PALETTE } from "./reportPalette";

const tabs = [
  ["overview", "Resumen"],
  ["revenue", "Ingresos"],
  ["classes", "Clases"],
  ["retention", "Retención"],
  ["instructors", "Instructoras"],
  ["egresos", "Egresos"],
] as const;

export function ReportsHeader({ onExport }: { onExport?: () => void }) {
  const location = useLocation();
  const active = location.pathname.split("/").filter(Boolean).pop() || "overview";
  return (
    <header className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C8A8B]">VARRE24 · Inteligencia del estudio</p>
          <h1 className="mt-2 font-bebas text-4xl tracking-wide text-[#1A060B]">Reportes</h1>
          <p className="mt-1 max-w-2xl text-sm text-[#260910]/65">Finanzas, operación de sala y retención en una sola vista para decidir qué abrir, promover y ajustar.</p>
        </div>
        {onExport && <button type="button" onClick={onExport} className="inline-flex items-center gap-2 rounded-full border border-[#3B0E1A]/20 bg-white px-4 py-2 text-xs font-semibold text-[#3B0E1A] transition-colors hover:bg-[#FFE4EE]"><Download size={14} /> Exportar CSV</button>}
      </div>
      <nav className="flex gap-1 overflow-x-auto border-b border-[#3B0E1A]/12 pb-px" aria-label="Secciones de reportes">
        {tabs.map(([key, label]) => (
          <Link key={key} to={`/admin/reports/${key}`} className={`whitespace-nowrap border-b-2 px-3 py-2 text-xs font-semibold transition-colors ${active === key ? "border-[#3B0E1A] text-[#3B0E1A]" : "border-transparent text-[#260910]/50 hover:text-[#3B0E1A]"}`} style={active === key ? { color: REPORT_PALETTE.primary } : undefined}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}
