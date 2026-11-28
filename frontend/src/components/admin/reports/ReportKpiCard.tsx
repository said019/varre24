import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { formatMXN, formatNumber, formatPercent } from "./reportPalette";

type Props = { label: string; value: unknown; kind?: "number" | "money" | "percent"; hint?: string; delta?: number | null; invertDeltaColor?: boolean; tone?: "default" | "primary" | "positive" | "alert" };

const tones = { default: "border-[#3B0E1A]/12 bg-white", primary: "border-[#3B0E1A]/20 bg-[#3B0E1A] text-white", positive: "border-emerald-200 bg-emerald-50", alert: "border-[#B85C43]/25 bg-[#FFF5F1]" };

export function ReportKpiCard({ label, value, kind = "number", hint, delta, invertDeltaColor = false, tone = "default" }: Props) {
  const formatted = kind === "money" ? formatMXN(value) : kind === "percent" ? formatPercent(value) : formatNumber(value);
  const positive = typeof delta === "number" ? (invertDeltaColor ? delta <= 0 : delta >= 0) : null;
  return <div className={`rounded-2xl border p-4 shadow-[0_16px_38px_-30px_rgba(59,14,26,0.5)] ${tones[tone]}`}>
    <p className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${tone === "primary" ? "text-[#FFD6E6]" : "text-[#260910]/55"}`}>{label}</p>
    <p className="mt-2 text-2xl font-bold tabular-nums tracking-tight">{formatted}</p>
    <div className={`mt-1 flex min-h-4 items-center justify-between gap-2 text-[11px] ${tone === "primary" ? "text-white/65" : "text-[#260910]/55"}`}>
      <span>{hint}</span>
      {typeof delta === "number" ? <span className={positive ? "text-emerald-700" : "text-red-700"}>{positive ? <ArrowUpRight size={12} className="inline" /> : <ArrowDownRight size={12} className="inline" />} {delta > 0 ? "+" : ""}{delta.toFixed(1)}%</span> : delta === null ? <span><Minus size={12} className="inline" /> —</span> : null}
    </div>
  </div>;
}
