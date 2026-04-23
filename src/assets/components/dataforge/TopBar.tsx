import { Bell, Calendar, ChevronDown, Plus } from "lucide-react";

export function TopBar({ title, subtitle }: { title: string; subtitle?: React.ReactNode }) {
  return (
    <header className="flex items-center justify-between px-8 py-6 border-b border-border">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-sm hover:bg-accent transition-colors">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          Thursday, 23 Apr 2026
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
        <button className="relative h-10 w-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-accent transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-destructive" />
        </button>
        <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-card border border-border">
          <div className="h-8 w-8 rounded-md bg-gradient-to-br from-primary to-purple flex items-center justify-center text-xs font-bold text-background">
            IR
          </div>
          <div className="text-sm">
            <p className="font-semibold leading-tight">Ian Riua</p>
            <p className="text-[11px] text-muted-foreground">Administrator</p>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="h-4 w-4" />
          New Report
        </button>
      </div>
    </header>
  );
}
