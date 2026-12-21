import { ArrowUpRight, Clock3, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { activities, challenges, kpis } from "@/lib/govpilot-data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader, Status, Surface, Lifecycle } from "./shared";
export function Dashboard() {
  return (
    <>
      <PageHeader
        eyebrow="Municipal Water Department"
        title="Innovation Procurement Overview"
        subtitle="Track challenges, startup evaluations, active pilots, and validated innovation across your department."
        action={
          <Button asChild>
            <Link to="/workspace/$view" params={{ view: "create-challenge" }}>
              <Plus />
              Create Challenge
            </Link>
          </Button>
        }
      />
      <Lifecycle active="Challenge" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
        {kpis.map((k, i) => (
          <div key={k.label} className="rounded-lg border bg-card p-4 shadow-panel">
            <p className="text-xs text-muted-foreground">{k.label}</p>
            <p className="mt-2 text-2xl font-semibold">{k.value}</p>
            <p
              className={`mt-2 text-[11px] ${i === 3 ? "text-warning-foreground" : "text-success"}`}
            >
              {k.trend}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Surface
          title="Active Challenges"
          action={
            <Button variant="ghost" size="sm" asChild>
              <Link to="/workspace/$view" params={{ view: "challenges" }}>
                View all
                <ArrowUpRight />
              </Link>
            </Button>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs text-muted-foreground">
                  <th className="pb-3 font-medium">Challenge</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Applications</th>
                  <th className="pb-3 font-medium">Stage</th>
                  <th className="pb-3 font-medium">Deadline</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {challenges.map((c) => (
                  <tr key={c.title} className="border-b last:border-0">
                    <td className="py-4">
                      <Link
                        to="/workspace/$view"
                        params={{ view: "challenge" }}
                        className="font-medium hover:text-primary"
                      >
                        {c.title}
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">{c.department}</p>
                    </td>
                    <td>{c.category}</td>
                    <td>{c.applications}</td>
                    <td>{c.stage}</td>
                    <td>{c.deadline}</td>
                    <td>
                      <Status tone="green">{c.status}</Status>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Surface>
        <Surface title="Active Pilots">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold">AquaVision</h3>
              <p className="text-sm text-muted-foreground">Water Leakage Detection · Pune Zone 3</p>
            </div>
            <Status tone="green">On Track</Status>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-5">
            <div>
              <p className="text-xs text-muted-foreground">Progress</p>
              <p className="mt-1 text-xl font-semibold">78%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">KPI achievement</p>
              <p className="mt-1 text-xl font-semibold text-success">91%</p>
            </div>
          </div>
          <Progress value={78} className="mt-4" />
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <div>
              <p className="text-xs text-muted-foreground">Current milestone</p>
              <p className="text-sm font-medium">60-Day Review</p>
            </div>
            <Button size="sm" variant="outline" asChild>
              <Link to="/workspace/$view" params={{ view: "pilot" }}>
                View Pilot
              </Link>
            </Button>
          </div>
        </Surface>
      </div>
      <Surface title="Recent Activity" className="mt-6">
        <div className="grid gap-0">
          {activities.map(([time, actor, action, related]) => (
            <div
              key={time + actor}
              className="grid grid-cols-[72px_20px_1fr] gap-2 border-b py-3 last:border-0"
            >
              <span className="text-xs text-muted-foreground">{time}</span>
              <span className="mt-1 size-2 rounded-full bg-primary ring-4 ring-primary/10" />
              <p className="text-sm">
                <b>{actor}</b> {action} <span className="text-primary">· {related}</span>
              </p>
            </div>
          ))}
        </div>
      </Surface>
    </>
  );
}
