import { ArrowUp, type LucideIcon } from "lucide-react";

type Props = {
  label: string;
  value: string;
  change: string;
  icon: LucideIcon;
  tone: "teal" | "blue" | "purple" | "orange";
};

const tones = {
  teal: { bg: "color-mix(in oklab, var(--color-success) 15%, transparent)", fg: "var(--color-success)", bar: "accent-bar-teal" },
  blue: { bg: "color-mix(in oklab, var(--color-info) 15%, transparent)", fg: "var(--color-info)", bar: "accent-bar-blue" },
  purple: { bg: "color-mix(in oklab, var(--color-purple) 15%, transparent)", fg: "var(--color-purple)", bar: "accent-bar-purple" },
  orange: { bg: "color-mix(in oklab, var(--color-orange) 15%, transparent)", fg: "var(--color-orange)", bar: "accent-bar-orange" },
};

export function KpiCard({ label, value, change, icon: Icon, tone }: Props) {
  const t = tones[tone];
  return (
    <div className="relative overflow-hidden rounded-xl bg-card border border-border p-5">
      <div className="flex items-start gap-4">
        <div
          className="h-11 w-11 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: t.bg }}
        >
          <Icon className="h-5 w-5" style={{ color: t.fg }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-muted-foreground uppercase mb-2">
            {label}
          </p>
          <p className="text-3xl font-bold leading-none mb-2">{value}</p>
          <p className="flex items-center gap-1 text-xs" style={{ color: "var(--color-success)" }}>
            <ArrowUp className="h-3 w-3" />
            {change}
          </p>
        </div>
      </div>
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${t.bar}`} />
    </div>
  );
}
