import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { lifecycle } from "@/lib/govpilot-data";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GovPilot — From Government Problems to Proven Innovation" },
      {
        name: "description",
        content:
          "Define challenges, discover startups, run controlled pilots, measure outcomes, build evidence, and scale what works.",
      },
      { property: "og:title", content: "GovPilot — Government Innovation Procurement" },
      {
        property: "og:description",
        content:
          "From government problems to proven innovation, with human oversight and traceable evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <main className="min-h-screen bg-background">
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          <b>GovPilot</b>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link to="/portals/$role" params={{ role: "startup" }}>
              Startup Portal
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/portals/$role" params={{ role: "evaluator" }}>
              Evaluator Portal
            </Link>
          </Button>
        </div>
      </header>
      <section className="border-y bg-hero">
        <div className="mx-auto grid min-h-[560px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase text-primary">
              Government innovation procurement
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              From Government Problems to Proven Innovation.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Define challenges. Discover startups. Run controlled pilots. Measure outcomes. Build
              evidence. Scale what works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link to="/workspace/$view" params={{ view: "create-challenge" }}>
                  Create a Challenge
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/workspace/$view" params={{ view: "discovery" }}>
                  Explore Innovation
                </Link>
              </Button>
            </div>
          </div>
          <div className="border-l border-primary/20 pl-8">
            <p className="text-sm leading-7 text-muted-foreground">
              GovPilot provides the intelligence, workflow, pilot management, and evidence layer
              needed to connect government demand with startup innovation and move validated
              solutions toward the applicable procurement pathway.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "Human-authorized decisions",
                "Explainable AI assistance",
                "End-to-end evidence traceability",
                "Predefined, measurable pilot KPIs",
              ].map((x) => (
                <p key={x} className="flex items-center gap-3 text-sm font-medium">
                  <span className="grid size-6 place-items-center rounded-full bg-success/10 text-success">
                    <Check className="size-3" />
                  </span>
                  {x}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12">
        <p className="mb-6 text-xs font-semibold uppercase text-muted-foreground">
          The innovation procurement lifecycle
        </p>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-9">
          {lifecycle.map((x, i) => (
            <div key={x} className="relative border-t-2 border-primary/25 pt-3">
              <span className="text-[10px] text-muted-foreground">0{i + 1}</span>
              <p className="mt-1 text-sm font-semibold">{x}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
