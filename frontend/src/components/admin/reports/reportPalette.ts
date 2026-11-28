export const REPORT_PALETTE = {
  primary: "#3B0E1A",
  secondary: "#7A8B67",
  alert: "#B85C43",
  ink: "#1A060B",
  soft: "#FCF8F7",
  blush: "#FFD6E6",
};

export const formatMXN = (value: unknown) =>
  Number(value || 0).toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 2,
  });

export const formatNumber = (value: unknown) => Number(value || 0).toLocaleString("es-MX");

export const formatPercent = (value: unknown) => `${Number(value || 0).toFixed(1)}%`;

export const getOccupancyBadgeTone = (rate: unknown) => {
  const value = Number(rate || 0);
  if (value >= 90) return { label: "Llena", className: "bg-emerald-50 text-emerald-800 border-emerald-200" };
  if (value >= 70) return { label: "Saludable", className: "bg-lime-50 text-lime-800 border-lime-200" };
  if (value >= 45) return { label: "Media", className: "bg-amber-50 text-amber-800 border-amber-200" };
  return { label: "Baja", className: "bg-red-50 text-red-800 border-red-200" };
};

export function exportRowsToCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const escape = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = `\uFEFF${[headers, ...rows.map((row) => headers.map((header) => row[header]))]
    .map((line) => line.map(escape).join(","))
    .join("\n")}`;
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
