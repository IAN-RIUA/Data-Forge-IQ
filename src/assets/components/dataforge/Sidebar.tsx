import { Link, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Database,
  Compass,
  FileText,
  Sparkles,
  Calendar,
  LayoutTemplate,
  TrendingUp,
  ShieldCheck,
  ScrollText,
  Settings,
  Grid3x3,
} from "lucide-react";

type Item = { to: string; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string; badgeTone?: "blue" | "purple" };

const main: Item[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/data-sources", label: "Data Sources", icon: Database, badge: "12", badgeTone: "blue" },
  { to: "/data-explorer", label: "Data Explorer", icon: Compass },
  { to: "/reports", label: "Reports", icon: FileText, badge: "8", badgeTone: "purple" },
];

const automation: Item[] = [
  { to: "/automations", label: "Automations", icon: Sparkles },
  { to: "/schedules", label: "Schedules", icon: Calendar },
  { to: "/templates", label: "Templates", icon: LayoutTemplate },
];

const insights: Item[] = [
  { to: "/insights", label: "Insights", icon: TrendingUp },
  { to: "/data-quality", label: "Data Quality", icon: ShieldCheck },
  { to: "/audit-log", label: "Audit Log", icon: ScrollText },
  { to: "/settings", label: "Settings", icon: Settings },
];

function Section({ title, items }: { title: string; items: Item[] }) {
  const location = useLocation();
  return (
    <div className="mb-6">
      <p className="px-3 mb-2 text-[10px] font-semibold tracking-[0.18em] text-muted-foreground/70 uppercase">
        {title}
      </p>
      <nav className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`group flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-primary/15 text-primary border border-primary/20"
                  : "text-sidebar-foreground hover:bg-accent/50 border border-transparent"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-[18px] w-[18px]" />
                {item.label}
              </span>
              {item.badge && (
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold ${
                    item.badgeTone === "purple"
                      ? "bg-purple/20 text-purple"
                      : "bg-info/20 text-info"
                  }`}
                  style={{
                    color: item.badgeTone === "purple" ? "var(--color-purple)" : "var(--color-info)",
                    backgroundColor: item.badgeTone === "purple"
                      ? "color-mix(in oklab, var(--color-purple) 18%, transparent)"
                      : "color-mix(in oklab, var(--color-info) 18%, transparent)",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="w-64 shrink-0 bg-sidebar border-r border-sidebar-border flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-purple flex items-center justify-center shadow-lg">
            <Grid3x3 className="h-5 w-5 text-background" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-[15px] font-bold leading-tight">DataForge IQ</h1>
            <p className="text-[10px] font-mono text-muted-foreground tracking-wider">
              smart · accurate ·<br />automated
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        <Section title="Main" items={main} />
        <Section title="Automation" items={automation} />
        <Section title="Insights" items={insights} />
      </div>

      <div className="m-3 p-3 rounded-lg bg-success/5 border border-success/20">
        <p className="text-[11px] font-mono leading-relaxed" style={{ color: "var(--color-success)" }}>
          All reports are 100% based<br />
          on your data. No assumptions.<br />
          No hallucinations.
        </p>
      </div>
    </aside>
  );
}
