import { Link, useParams } from "@tanstack/react-router";
import { Bell, CircleHelp, Menu, Search, ShieldCheck, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { navGroups } from "@/lib/govpilot-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const searchItems = [
  ["Challenges", "AI-Based Water Leakage Detection", "challenges"],
  ["Startups", "AquaVision", "startup"],
  ["Pilots", "AquaVision Pilot · Pune Zone 3", "pilot"],
  ["Evidence", "Independent_Validation.pdf", "evidence"],
  ["Reports", "Pilot Completion Report", "report"],
];

export function AppShell({ children }: { children: ReactNode }) {
  const params = useParams({ strict: false }) as { view?: string };
  const active = params.view ?? "dashboard";
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [query, setQuery] = useState("");
  const filtered = searchItems.filter((item) =>
    (item[1] ?? "").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="min-h-screen bg-background text-foreground">
      {open && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-overlay lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-sidebar-border bg-sidebar transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
              <ShieldCheck className="size-5" />
            </span>
            <span>
              <b className="block text-base">GovPilot</b>
              <span className="block text-[10px] uppercase text-sidebar-foreground/55">
                Innovation OS
              </span>
            </span>
          </Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(false)}>
            <X />
          </Button>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-5">
              <p className="mb-1 px-3 text-[10px] font-semibold uppercase text-sidebar-foreground/45">
                {group.label}
              </p>
              {group.items.map((item) => (
                <Link
                  key={item.view}
                  to="/workspace/$view"
                  params={{ view: item.view }}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "mb-0.5 flex h-9 items-center rounded-md px-3 text-sm transition-colors",
                    active === item.view
                      ? "bg-sidebar-accent font-medium text-sidebar-primary"
                      : "text-sidebar-foreground/72 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              AS
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Ananya Sharma</p>
              <p className="truncate text-xs text-sidebar-foreground/55">Municipal Water Dept.</p>
              <p className="text-[10px] font-medium text-primary">Government Officer</p>
            </div>
          </div>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur md:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </Button>
          <button
            onClick={() => setSearchOpen(true)}
            className="flex h-9 max-w-xl flex-1 items-center gap-2 rounded-md border bg-muted/40 px-3 text-left text-sm text-muted-foreground"
          >
            <Search className="size-4" />
            <span className="hidden sm:inline">
              Search challenges, startups, pilots, evidence...
            </span>
            <kbd className="ml-auto hidden rounded border bg-background px-1.5 py-0.5 text-[10px] md:inline">
              ⌘ K
            </kbd>
          </button>
          <div className="ml-auto hidden items-center gap-2 md:flex">
            <span className="text-xs text-muted-foreground">Municipal Water Department</span>
            <Badge variant="outline">Government Officer</Badge>
          </div>
          <Button variant="ghost" size="icon" aria-label="Help">
            <CircleHelp />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Notifications"
            onClick={() => setNotifications(true)}
          >
            <Bell />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-critical" />
          </Button>
        </header>
        <main className="mx-auto max-w-[1500px] p-4 md:p-6 lg:p-8">{children}</main>
      </div>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-[18%] translate-y-0 p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Global search</DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-2 border-b px-4">
            <Search className="size-4 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search GovPilot"
              className="h-14 border-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-96 overflow-auto p-2">
            {filtered.map(([type, name, view]) => (
              <Link
                key={name}
                to="/workspace/$view"
                params={{ view: view ?? "dashboard" }}
                onClick={() => setSearchOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-3 hover:bg-muted"
              >
                <span className="text-sm font-medium">{name}</span>
                <span className="text-xs text-muted-foreground">{type}</span>
              </Link>
            ))}
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Notifications</DialogTitle>
          </DialogHeader>
          <div className="space-y-1">
            {[
              "New startup application received",
              "Evaluation assigned to you",
              "60-day pilot milestone due",
              "Independent validation completed",
              "Pilot risk detected",
            ].map((n, i) => (
              <div key={n} className="flex gap-3 rounded-md p-3 hover:bg-muted">
                <span
                  className={cn(
                    "mt-1.5 size-2 rounded-full",
                    i < 2 ? "bg-primary" : "bg-muted-foreground/30",
                  )}
                />
                <div>
                  <p className="text-sm font-medium">{n}</p>
                  <p className="text-xs text-muted-foreground">
                    {i + 1} hour{i ? "s" : ""} ago
                  </p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
