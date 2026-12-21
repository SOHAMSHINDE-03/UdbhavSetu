import { Link } from "@tanstack/react-router";
import { Check, ChevronRight, CircleAlert, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { lifecycle } from "@/lib/govpilot-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-semibold uppercase text-primary">{eyebrow}</p>}
        <h1 className="text-2xl font-semibold tracking-tight md:text-[28px]">{title}</h1>
        {subtitle && (
          <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
export function Surface({
  title,
  description,
  action,
  children,
  className,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-lg border bg-card shadow-panel", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-4 border-b px-5 py-4">
          <div>
            {title && <h2 className="font-semibold">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}
export function Status({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "green" | "amber" | "red" | "neutral";
}) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium",
        tone === "green" && "border-success/25 bg-success/10 text-success",
        tone === "amber" && "border-warning/25 bg-warning/10 text-warning-foreground",
        tone === "red" && "border-critical/25 bg-critical/10 text-critical",
        tone === "blue" && "border-primary/25 bg-primary/10 text-primary",
        tone === "neutral" && "bg-muted text-muted-foreground",
      )}
    >
      {children}
    </Badge>
  );
}
export function Lifecycle({ active }: { active: string }) {
  const idx = lifecycle.indexOf(active);
  return (
    <div className="mb-6 overflow-x-auto rounded-lg border bg-card px-4 py-3">
      <div className="flex min-w-[880px] items-center">
        {lifecycle.map((step, i) => (
          <div key={step} className="flex flex-1 items-center">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-full border text-[10px] font-bold",
                  i < idx && "border-success bg-success text-success-foreground",
                  i === idx && "border-primary bg-primary text-primary-foreground",
                  i > idx && "bg-muted text-muted-foreground",
                )}
              >
                {i < idx ? <Check className="size-3" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-xs font-medium",
                  i === idx ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {step}
              </span>
            </div>
            {i < lifecycle.length - 1 && <ChevronRight className="mx-2 size-3 text-border" />}
          </div>
        ))}
      </div>
    </div>
  );
}
export function AIBox({
  title = "AI-assisted insight",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-ai/25 bg-ai-soft p-4">
      <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ai">
        <Sparkles className="size-4" />
        {title}
        <Status tone="neutral">Suggestion</Status>
      </div>
      <div className="text-sm leading-6 text-foreground/85">{children}</div>
      <p className="mt-3 flex gap-2 border-t border-ai/15 pt-3 text-xs text-muted-foreground">
        <CircleAlert className="mt-0.5 size-3.5 shrink-0" />
        AI supports analysis only. Authorized officials review evidence and make final decisions.
      </p>
    </div>
  );
}
export function NextButton({ view, children }: { view: string; children: ReactNode }) {
  return (
    <Button asChild>
      <Link to="/workspace/$view" params={{ view }}>
        {children}
        <ChevronRight />
      </Link>
    </Button>
  );
}
export function Meta({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className="text-[11px] uppercase text-muted-foreground">{label}</p>
      <div className="mt-1 text-sm font-medium">{value}</div>
    </div>
  );
}
