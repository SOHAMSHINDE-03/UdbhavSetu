import { useState } from "react";
import { Award, Building2, Check, MapPin, Search, ShieldCheck, Users } from "lucide-react";
import { startups } from "@/lib/govpilot-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIBox, Lifecycle, Meta, NextButton, PageHeader, Status, Surface } from "./shared";
export function Discovery() {
  const [query, setQuery] = useState("");
  const list = startups.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.tags.join(" ").toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <PageHeader
        eyebrow="Challenge · Water Leakage Detection"
        title="Discover Solutions"
        subtitle="Find startups with capabilities relevant to your challenge. Match explanations support screening; they do not determine selection."
      />
      <Lifecycle active="Startup" />
      <div className="mb-5 flex flex-col gap-3 rounded-lg border bg-card p-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search startups or capabilities"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        {["Domain", "Technology", "Certification", "Deployment", "Location"].map((f) => (
          <select key={f} className="h-9 rounded-md border bg-background px-3 text-sm">
            <option>{f}</option>
          </select>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        {list.map((s, i) => (
          <Surface key={s.name}>
            <div className="flex justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{s.name}</h2>
                <p className="text-sm text-muted-foreground">{s.summary}</p>
              </div>
              <Status tone={s.status === "Verified" ? "green" : "blue"}>{s.status}</Status>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <Status key={t} tone="neutral">
                  {t}
                </Status>
              ))}
            </div>
            <div className="mt-4 space-y-2">
              {s.credentials.map((c) => (
                <p key={c} className="flex items-center gap-2 text-xs">
                  <Check className="size-3.5 text-success" />
                  {c}
                </p>
              ))}
            </div>
            <div className="mt-4">
              <AIBox title="Why this startup matches">{s.match}</AIBox>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {i === 0 ? (
                <>
                  <NextButton view="startup">View Profile</NextButton>
                  <Button variant="outline">Compare</Button>
                  <Button variant="outline">Evaluate</Button>
                </>
              ) : (
                <Button variant="outline">View Profile</Button>
              )}
            </div>
          </Surface>
        ))}
      </div>
    </>
  );
}
export function StartupProfile() {
  return (
    <>
      <PageHeader
        eyebrow="Innovation Passport · IP-2048"
        title="AquaVision"
        subtitle="AI-powered water infrastructure monitoring"
        action={
          <Status tone="green">
            <ShieldCheck className="mr-1 size-3" />
            Verified Startup
          </Status>
        }
      />
      <Lifecycle active="Startup" />
      <div className="grid gap-5 lg:grid-cols-[1.5fr_.8fr]">
        <div className="space-y-5">
          <Surface title="Company">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              <Meta label="Founded" value="2019" />
              <Meta label="Industry" value="Water technology" />
              <Meta label="Location" value="Bengaluru, India" />
              <Meta label="Team size" value="42" />
            </div>
          </Surface>
          <Surface title="Verified capabilities">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "AI anomaly detection",
                "IoT sensing",
                "Predictive analytics",
                "Infrastructure monitoring",
              ].map((x) => (
                <div key={x} className="flex items-center gap-2 rounded-md border p-3 text-sm">
                  <Check className="size-4 text-success" />
                  {x}
                </div>
              ))}
            </div>
          </Surface>
          <Surface title="Previous deployments">
            <div className="grid gap-3 sm:grid-cols-2">
              <Deployment
                city="Nashik Municipal Corporation"
                result="18% measured water-loss reduction"
              />
              <Deployment city="Surat Water Utility" result="91% leak-detection rate" />
            </div>
          </Surface>
          <Surface title="Pilot history">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Municipal network monitoring</p>
                <p className="text-sm text-muted-foreground">2 completed pilots · 1 active</p>
              </div>
              <Status tone="green">Evidence verified</Status>
            </div>
          </Surface>
        </div>
        <div className="space-y-5">
          <Surface title="Government readiness">
            <div className="space-y-5">
              <Meta label="Government deployments" value="2 verified" />
              <Meta label="Security" value="ISO 27001 · valid to 2027" />
              <Meta label="Data practices" value="India-hosted · retention controls" />
              <Meta label="Pilot outcomes" value="2 independently validated" />
              <Meta label="Registration" value="DPIIT recognized startup" />
            </div>
          </Surface>
          <AIBox title="Explainable challenge match">
            AquaVision aligns on four verified capabilities and provides municipal deployment
            evidence. Security documentation still requires evaluator confirmation.
          </AIBox>
          <NextButton view="evaluation">Open Evaluation Room</NextButton>
        </div>
      </div>
    </>
  );
}
function Deployment({ city, result }: { city: string; result: string }) {
  return (
    <div className="rounded-md border p-4">
      <Building2 className="size-5 text-primary" />
      <p className="mt-3 font-medium">{city}</p>
      <p className="mt-1 text-sm text-muted-foreground">{result}</p>
    </div>
  );
}
