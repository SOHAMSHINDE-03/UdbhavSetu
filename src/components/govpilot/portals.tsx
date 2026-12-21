import { ArrowRight, Check, Clock3, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Meta, PageHeader, Status, Surface } from "./shared";
export function Portal({ type }: { type: "startup" | "evaluator" }) {
  if (type === "startup")
    return (
      <>
        <PageHeader
          eyebrow="Startup workspace"
          title="AquaVision Portal"
          subtitle="Track applications, pilot delivery, evidence, approvals, and payment milestones."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Open Challenges", "8"],
            ["Applications", "3"],
            ["Active Pilots", "1"],
            ["Verified Pilots", "2"],
            ["Pending Milestones", "1"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-lg border bg-card p-4">
              <p className="text-xs text-muted-foreground">{l}</p>
              <p className="mt-2 text-2xl font-semibold">{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_.8fr]">
          <Surface title="Active pilot">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">Water Leakage Detection</p>
                <p className="text-sm text-muted-foreground">Pune Zone 3 · 60-Day Review</p>
              </div>
              <Status tone="green">On track</Status>
            </div>
            <Progress value={78} className="mt-5" />
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Meta label="Progress" value="78%" />
              <Meta label="Evidence" value="8 / 9 files" />
              <Meta label="Next payment" value="₹5 lakh · pending" />
            </div>
          </Surface>
          <Surface title="Required action">
            <p className="text-sm font-medium">Submit SCADA integration test evidence</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Due 28 Sep 2026 for milestone approval and payment review.
            </p>
            <Button className="mt-4">
              Submit Evidence
              <ArrowRight />
            </Button>
          </Surface>
        </div>
      </>
    );
  return (
    <>
      <PageHeader
        eyebrow="Independent evaluator workspace"
        title="My Evaluations"
        subtitle="Review assigned proposals and pilot evidence using standardized, transparent criteria."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {[
          ["Water Leakage Detection", "AquaVision", "Pending Review", "12 Oct 2026"],
          ["Predictive Waste Collection", "CivicRoute", "In Progress", "15 Oct 2026"],
        ].map(([c, s, status, d]) => (
          <Surface key={c}>
            <div className="flex justify-between">
              <Status tone={status === "Pending Review" ? "amber" : "blue"}>{status}</Status>
              <span className="text-xs text-muted-foreground">Due {d}</span>
            </div>
            <h2 className="mt-4 font-semibold">{c}</h2>
            <p className="text-sm text-muted-foreground">Startup: {s}</p>
            <Button className="mt-5">
              Start Evaluation
              <ArrowRight />
            </Button>
          </Surface>
        ))}
      </div>
      <Surface
        title="Pilot Validation"
        description="Pilots awaiting independent evidence review"
        className="mt-5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileCheck2 className="text-primary" />
            <div>
              <p className="font-medium">AquaVision Pilot</p>
              <p className="text-xs text-muted-foreground">Pune Zone 3 · 12 evidence items</p>
            </div>
          </div>
          <Button variant="outline">Review evidence</Button>
        </div>
      </Surface>
    </>
  );
}
export function Placeholder({ view }: { view: string }) {
  return (
    <>
      <PageHeader
        title={view.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
        subtitle="This workspace is ready for connected GovPilot records and authorized department workflows."
      />
      <Surface>
        <div className="py-16 text-center">
          <Clock3 className="mx-auto size-8 text-primary" />
          <h2 className="mt-4 font-semibold">GovPilot workspace</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Use the navigation to continue the complete innovation procurement demo.
          </p>
        </div>
      </Surface>
    </>
  );
}
