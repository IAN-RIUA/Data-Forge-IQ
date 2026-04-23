import { useState } from "react";
import { FileSpreadsheet, BarChart3, ShieldCheck, FileText, Database } from "lucide-react";

type Job = { name: string; sub: string; icon: React.ComponentType<{ className?: string }>; tone: string; on: boolean };

const initial: Job[] = [
  { name: "Daily Data Import", sub: "Every day at 07:00 AM", icon: FileSpreadsheet, tone: "var(--color-orange)", on: true },
  { name: "Daily Reports Generation", sub: "Every day at 08:00 AM", icon: BarChart3, tone: "var(--color-info)", on: true },
  { name: "Data Quality Check", sub: "Every day at 06:30 AM", icon: ShieldCheck, tone: "var(--color-success)", on: true },
  { name: "Weekly Summary Report", sub: "Every Monday at 09:00 AM", icon: FileText, tone: "var(--color-purple)", on: true },
  { name: "Monthly Archive & Backup", sub: "1st of every month at 00:00", icon: Database, tone: "var(--color-muted-foreground)", on: false },
];

const reports = [
  { name: "Daily Attendance Report", time: "08:45 AM", status: "Done", color: "var(--color-success)" },
  { name: "Agent Performance Report", time: "08:15 AM", status: "Done", color: "var(--color-success)" },
  { name: "KPI Summary — April 2026", time: "Running now...", status: "Running", color: "var(--color-info)" },
];

export function Automations() {
  const [jobs, setJobs] = useState(initial);

  return (
    <div className="rounded-xl bg-card border border-border p-6 h-full flex flex-col">
      <div className="mb-5">
        <h2 className="text-lg font-bold">Automations & Schedules</h2>
        <p className="text-xs text-muted-foreground mt-1">Active pipeline jobs</p>
      </div>

      <div className="space-y-2 mb-6">
        {jobs.map((j, i) => {
          const Icon = j.icon;
          return (
            <div key={j.name} className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/30 transition-colors">
              <div className="h-9 w-9 rounded-lg flex items-center justify-center shrink-0" style={{
                backgroundColor: `color-mix(in oklab, ${j.tone} 15%, transparent)`,
              }}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{j.name}</p>
                <p className="text-[11px] text-muted-foreground">{j.sub}</p>
              </div>
              <button
                onClick={() => setJobs((prev) => prev.map((p, idx) => idx === i ? { ...p, on: !p.on } : p))}
                className="relative h-5 w-9 rounded-full transition-colors shrink-0"
                style={{ backgroundColor: j.on ? "var(--color-success)" : "var(--color-muted)" }}
              >
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${j.on ? "left-[18px]" : "left-0.5"}`} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="border-t border-border pt-5">
        <h3 className="text-sm font-bold mb-3">Recent Reports</h3>
        <div className="space-y-2">
          {reports.map((r) => (
            <div key={r.name} className="flex items-center gap-3 p-2 rounded-lg">
              <span className="h-7 w-7 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0" style={{
                backgroundColor: "color-mix(in oklab, var(--color-success) 18%, transparent)",
                color: "var(--color-success)",
              }}>X</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{r.name}</p>
                <p className="text-[11px] text-muted-foreground">{r.time}</p>
              </div>
              <span className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-md" style={{
                backgroundColor: `color-mix(in oklab, ${r.color} 12%, transparent)`,
                color: r.color,
              }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: r.color }} />
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
