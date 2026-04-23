import { Info } from "lucide-react";

const rows = [
  { label: "Valid Rows", value: "122,921", pct: "98%", color: "var(--color-success)" },
  { label: "Duplicates", value: "1,532", pct: "1.2%", color: "var(--color-warning)" },
  { label: "Missing Values", value: "977", pct: "0.8%", color: "var(--color-destructive)" },
  { label: "Errors", value: "0", pct: "0%", color: "var(--color-muted-foreground)" },
];

export function DataQuality() {
  return (
    <div className="rounded-xl bg-card border border-border p-6 h-full flex flex-col">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">Data Quality Summary</h2>
          <p className="text-xs text-muted-foreground mt-1">Based on today's pipeline runs</p>
        </div>
        <button className="text-xs" style={{ color: "var(--color-info)" }}>View All</button>
      </div>

      <div className="flex items-center gap-8 mb-6">
        <div className="text-center shrink-0">
          <p className="text-5xl font-bold font-mono" style={{ color: "var(--color-success)" }}>98%</p>
          <p className="text-xs text-muted-foreground mt-1">Quality</p>
        </div>
        <div className="flex-1 space-y-3">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center justify-between gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.color }} />
                {r.label}
              </span>
              <span className="flex items-center gap-3">
                <span className="font-mono font-semibold tabular-nums">{r.value}</span>
                <span className="text-xs text-muted-foreground tabular-nums w-10 text-right">{r.pct}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-lg p-4 border" style={{
        backgroundColor: "color-mix(in oklab, var(--color-info) 8%, transparent)",
        borderColor: "color-mix(in oklab, var(--color-info) 25%, transparent)",
      }}>
        <div className="flex gap-2">
          <Info className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "var(--color-info)" }} />
          <p className="text-xs leading-relaxed">
            All data quality checks are based solely on the provided data. No assumptions are made.
          </p>
        </div>
      </div>
    </div>
  );
}
