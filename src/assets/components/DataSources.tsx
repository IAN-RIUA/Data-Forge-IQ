import { Upload } from "lucide-react";

const files = [
  { name: "Attendance_Apr2026.xlsx", rows: "25,430", time: "Today 08:40 AM" },
  { name: "KPI_Apr2026.xlsx", rows: "45,678", time: "Today 08:35 AM" },
  { name: "Agents_Apr2026.xlsx", rows: "18,765", time: "Today 08:20 AM" },
  { name: "CheckIn_Apr2026.xlsx", rows: "22,345", time: "Today 08:10 AM" },
  { name: "Summary_Q1_2026.xlsx", rows: "13,212", time: "Today 07:55 AM" },
];

export function DataSources() {
  return (
    <div className="rounded-xl bg-card border border-border p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-lg font-bold">Data Sources</h2>
          <p className="text-xs text-muted-foreground mt-1">Connected Excel files</p>
        </div>
        <button className="text-xs" style={{ color: "var(--color-info)" }}>View All</button>
      </div>

      <div className="grid grid-cols-[1fr_70px_90px_130px_110px] gap-4 px-2 pb-3 border-b border-border text-[10px] font-semibold tracking-[0.15em] text-muted-foreground uppercase">
        <span>Source Name</span>
        <span>Type</span>
        <span>Rows</span>
        <span>Last Updated</span>
        <span>Status</span>
      </div>

      <div className="divide-y divide-border">
        {files.map((f) => (
          <div key={f.name} className="grid grid-cols-[1fr_70px_90px_130px_110px] gap-4 items-center px-2 py-3 text-sm">
            <span className="flex items-center gap-3">
              <span className="h-7 w-7 rounded-md flex items-center justify-center text-[10px] font-bold" style={{
                backgroundColor: "color-mix(in oklab, var(--color-success) 18%, transparent)",
                color: "var(--color-success)",
              }}>X</span>
              {f.name}
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono w-fit" style={{
              backgroundColor: "color-mix(in oklab, var(--color-success) 12%, transparent)",
              color: "var(--color-success)",
            }}>Excel</span>
            <span className="font-mono tabular-nums">{f.rows}</span>
            <span className="text-muted-foreground text-xs">{f.time}</span>
            <span className="flex items-center gap-1.5 text-xs" style={{ color: "var(--color-success)" }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "var(--color-success)" }} />
              Connected
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-lg border-2 border-dashed border-border p-8 flex flex-col items-center justify-center text-center" style={{
        borderColor: "color-mix(in oklab, var(--color-info) 25%, transparent)",
      }}>
        <div className="h-10 w-10 rounded-lg flex items-center justify-center mb-2" style={{
          backgroundColor: "color-mix(in oklab, var(--color-info) 15%, transparent)",
        }}>
          <Upload className="h-5 w-5" style={{ color: "var(--color-info)" }} />
        </div>
        <p className="text-sm">
          <span className="font-semibold" style={{ color: "var(--color-info)" }}>Drag & drop Excel files here</span>
          <span className="text-muted-foreground"> or click to browse</span>
        </p>
      </div>
    </div>
  );
}
