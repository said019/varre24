import { useMemo } from "react";

type Props = { start: string; end: string; onChange: (range: { start: string; end: string }) => void };

const key = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export function ReportDateFilter({ start, end, onChange }: Props) {
  const presets = useMemo(() => {
    const today = new Date();
    const make = (days: number) => ({ start: key(new Date(today.getTime() - (days - 1) * 86400000)), end: key(today) });
    const month = key(new Date(today.getFullYear(), today.getMonth(), 1));
    const previousMonth = key(new Date(today.getFullYear(), today.getMonth() - 1, 1));
    const previousMonthEnd = key(new Date(today.getFullYear(), today.getMonth(), 0));
    return [
      ["7 días", make(7)], ["15 días", make(15)], ["30 días", make(30)], ["Este mes", { start: month, end: key(today) }],
      ["Mes anterior", { start: previousMonth, end: previousMonthEnd }], ["3 meses", make(90)], ["Este año", { start: `${today.getFullYear()}-01-01`, end: key(today) }],
    ] as const;
  }, []);
  return (
    <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-[#3B0E1A]/12 bg-white/70 p-3">
      <div className="flex flex-wrap gap-1.5">
        {presets.map(([label, range]) => <button type="button" key={label} onClick={() => onChange(range)} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors ${start === range.start && end === range.end ? "bg-[#3B0E1A] text-white" : "bg-[#3B0E1A]/[0.06] text-[#3B0E1A] hover:bg-[#FFE4EE]"}`}>{label}</button>)}
      </div>
      <label className="text-[11px] font-medium text-[#260910]/70">Desde<input type="date" value={start} onChange={(event) => onChange({ start: event.target.value, end })} className="mt-1 block rounded-lg border border-[#3B0E1A]/15 bg-[#FCF8F7] px-2 py-1.5 text-xs" /></label>
      <label className="text-[11px] font-medium text-[#260910]/70">Hasta<input type="date" value={end} min={start} onChange={(event) => onChange({ start, end: event.target.value })} className="mt-1 block rounded-lg border border-[#3B0E1A]/15 bg-[#FCF8F7] px-2 py-1.5 text-xs" /></label>
    </div>
  );
}
