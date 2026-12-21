import { useState } from "react";
import { AlertTriangle, Check, Pencil, Plus, Sparkles } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { AIBox, Lifecycle, Meta, NextButton, PageHeader, Status, Surface } from "./shared";
const chart = [
  { month: "Baseline", loss: 32, target: 25 },
  { month: "Month 1", loss: 28, target: 25 },
  { month: "Month 2", loss: 24, target: 25 },
  { month: "Month 3", loss: 22, target: 25 },
];
const milestone = [
  ["System Installation", "Completed", "20 Jun"],
  ["System Integration", "Completed", "04 Jul"],
  ["30-Day Review", "Completed", "20 Jul"],
  ["60-Day Review", "In Progress", "20 Aug"],
  ["Final Validation", "Upcoming", "20 Sep"],
];
export function CreatePilot() {
  const [suggested, setSuggested] = useState(false);
  return (
    <>
      <PageHeader
        eyebrow="Selected startup · AquaVision"
        title="Create Pilot"
        subtitle="Define a controlled scope, measurable outcomes, and approval gates before work begins."
      />
      <Lifecycle active="Pilot" />
      <div className="grid gap-5 lg:grid-cols-2">
        <Surface title="Pilot scope">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Startup", "AquaVision"],
              ["Challenge", "AI-Based Water Leakage Detection"],
              ["Location", "Pune Zone 3"],
              ["Duration", "90 days"],
              ["Coverage", "50 km pipeline"],
              ["Budget", "₹25 lakh"],
            ].map(([l, v]) => (
              <div key={l}>
                <Label>{l}</Label>
                <Input className="mt-2" defaultValue={v} />
              </div>
            ))}
          </div>
        </Surface>
        <Surface
          title="Define Pilot KPIs"
          action={
            <Button size="sm" variant="outline" onClick={() => setSuggested(true)}>
              <Sparkles />
              Suggest KPIs
            </Button>
          }
        >
          <div className="space-y-3">
            {[
              ["Water Loss Reduction", "Baseline 32%", "Target 25% or lower"],
              ["Leak Detection Rate", "No reliable baseline", "Target 90%+"],
              ["Detection Time", "Baseline 48 hours", "Target less than 24 hours"],
              ["Cost per Kilometer", "Department baseline", "Target configured by department"],
            ].map(([n, b, t]) => (
              <div key={n} className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <p className="text-sm font-medium">{n}</p>
                  <p className="text-xs text-muted-foreground">
                    {b} · {t}
                  </p>
                </div>
                <Button size="icon" variant="ghost">
                  <Pencil />
                </Button>
              </div>
            ))}
            <Button variant="ghost" className="w-full">
              <Plus />
              Add KPI
            </Button>
          </div>
          {suggested && (
            <p className="mt-3 rounded-md bg-ai-soft p-3 text-xs text-ai">
              AI suggestions added for officer review. All targets remain editable.
            </p>
          )}
        </Surface>
      </div>
      <div className="mt-5 flex justify-end">
        <NextButton view="pilot">Create pilot & open control tower</NextButton>
      </div>
    </>
  );
}
export function PilotControl() {
  return (
    <>
      <PageHeader
        eyebrow="AquaVision Pilot · PIL-2026-007"
        title="Pune Zone 3 · 90 Days"
        subtitle="Controlled pilot for AI-based water leakage detection"
        action={<Status tone="green">On Track</Status>}
      />
      <Lifecycle active="KPI" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Progress", "78%"],
          ["KPI Achievement", "91%"],
          ["Budget Utilization", "62%"],
          ["Milestones", "4 / 5"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg border bg-card p-4 shadow-panel">
            <p className="text-xs text-muted-foreground">{l}</p>
            <p className="mt-2 text-2xl font-semibold">{v}</p>
            <Progress value={Number((v ?? "").replace(/\D/g, "")) || 80} className="mt-3" />
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_.8fr]">
        <Surface
          title="Water Loss"
          description="Percentage of treated water lost across pilot coverage"
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="loss" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tickLine={false} />
                <YAxis domain={[15, 35]} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="loss"
                  stroke="var(--color-primary)"
                  strokeWidth={2}
                  fill="url(#loss)"
                />
                <Area
                  type="monotone"
                  dataKey="target"
                  stroke="var(--color-success)"
                  strokeDasharray="5 5"
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t pt-4">
            <Meta label="Baseline" value="32%" />
            <Meta label="Month 3" value="22%" />
            <Meta label="Target" value={<span className="text-success">25% · Achieved</span>} />
          </div>
        </Surface>
        <div className="space-y-5">
          <Surface title="KPI Results">
            <div className="space-y-5">
              <Metric label="Leak Detection Rate" target="90%" actual="94%" />
              <Metric label="Detection Time" target="<24 hours" actual="16 hours" />
              <Metric label="Water Loss" target="≤25%" actual="22%" />
            </div>
          </Surface>
          <Surface title="Active Risks">
            <div className="flex gap-3">
              <AlertTriangle className="mt-1 size-5 text-warning-foreground" />
              <div>
                <div className="flex gap-2">
                  <b className="text-sm">SCADA Integration</b>
                  <Status tone="amber">Medium</Status>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Integration testing is taking longer than planned and may affect the next
                  milestone.
                </p>
                <Button size="sm" variant="outline" className="mt-3">
                  Review
                </Button>
              </div>
            </div>
          </Surface>
        </div>
      </div>
      <Surface title="Pilot Milestones" className="mt-5">
        <div className="grid gap-3 lg:grid-cols-5">
          {milestone.map((m, i) => (
            <div key={m[0]} className="rounded-md border p-3">
              <div className="flex justify-between">
                <span className="grid size-6 place-items-center rounded-full bg-muted text-xs">
                  {i + 1}
                </span>
                <Status
                  tone={
                    m[1] === "Completed" ? "green" : m[1] === "In Progress" ? "blue" : "neutral"
                  }
                >
                  {m[1]}
                </Status>
              </div>
              <p className="mt-3 text-sm font-medium">{m[0]}</p>
              <p className="mt-1 text-xs text-muted-foreground">Due {m[2]}</p>
              <p className="mt-3 text-xs">Deliverable · Evidence · Payment gate</p>
            </div>
          ))}
        </div>
      </Surface>
      <div className="mt-5 flex justify-end">
        <NextButton view="evidence">Open Evidence Trail</NextButton>
      </div>
    </>
  );
}
function Metric({ label, target, actual }: { label: string; target: string; actual: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <b className="text-success">{actual}</b>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">Target {target} · achieved</p>
    </div>
  );
}
