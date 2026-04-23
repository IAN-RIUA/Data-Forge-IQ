import { ChevronDown } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

const data = [
  { h: "00", v: 2400 }, { h: "02", v: 1800 }, { h: "04", v: 3200 },
  { h: "06", v: 5400 }, { h: "08", v: 8900 }, { h: "10", v: 11200 },
  { h: "12", v: 14500 }, { h: "14", v: 13100 }, { h: "16", v: 15800 },
  { h: "18", v: 12400 }, { h: "20", v: 9100 }, { h: "22", v: 6200 },
];

export function DataOverview() {
  return (
    <div className="rounded-xl bg-card border border-border p-6 h-full flex flex-col">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">Data Overview</h2>
          <p className="text-xs text-muted-foreground mt-1">Rows processed across all sources today</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary border border-border text-xs">
          Today
          <ChevronDown className="h-3 w-3" />
        </button>
      </div>

      <div className="flex-1 min-h-[240px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="dfArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.72 0.16 230)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="oklch(0.72 0.16 230)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.3 0.04 240 / 0.4)" vertical={false} />
            <XAxis dataKey="h" stroke="oklch(0.65 0.03 240)" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="oklch(0.65 0.03 240)" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.22 0.045 240)",
                border: "1px solid oklch(0.3 0.04 240)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Area type="monotone" dataKey="v" stroke="oklch(0.72 0.16 230)" strokeWidth={2} fill="url(#dfArea)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
        <Stat label="Total Rows" value="125,430" color="var(--color-foreground)" />
        <Stat label="Unique Records" value="98,765" color="var(--color-info)" />
        <Stat label="Columns" value="47" color="var(--color-purple)" />
        <Stat label="Data Sources" value="12" color="var(--color-success)" />
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div>
      <p className="text-[11px] text-muted-foreground mb-1.5">{label}</p>
      <p className="text-xl font-bold font-mono" style={{ color }}>{value}</p>
    </div>
  );
}
