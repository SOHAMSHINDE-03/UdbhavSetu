import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Check, FileText, LockKeyhole, Plus, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AIBox, Lifecycle, Meta, NextButton, PageHeader, Status, Surface } from "./shared";
export function CreateChallenge() {
  const [generated, setGenerated] = useState(false);
  const [published, setPublished] = useState(false);
  return (
    <>
      <PageHeader
        eyebrow="New challenge · Step 1 of 2"
        title={generated ? "Review structured challenge" : "Define the government problem"}
        subtitle="Start with the operational need. GovPilot can suggest a measurable challenge without prescribing a winner."
      />
      <Lifecycle active="Problem" />
      {!generated ? (
        <div className="grid gap-6 xl:grid-cols-[1.5fr_.7fr]">
          <Surface title="Problem statement">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Challenge Title">
                <Input defaultValue="AI-Based Water Leakage Detection" />
              </Field>
              <Field label="Department">
                <Input defaultValue="Municipal Water Department" />
              </Field>
              <Field label="Category">
                <select className="h-9 w-full rounded-md border bg-background px-3 text-sm">
                  <option>Water Management</option>
                  <option>Healthcare</option>
                  <option>Waste Management</option>
                  <option>Agriculture</option>
                  <option>Transportation</option>
                  <option>Education</option>
                  <option>Energy</option>
                  <option>Public Safety</option>
                  <option>Digital Governance</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Location">
                <Input defaultValue="Pune Zone 3" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Describe the Problem">
                  <Textarea
                    className="min-h-32"
                    defaultValue="High levels of unidentified leakage across the municipal water pipeline network are causing avoidable water loss, delayed maintenance, and rising operating costs."
                    placeholder="Describe the operational problem in simple language. You do not need to define the technical solution."
                  />
                </Field>
              </div>
              <Field label="Budget range">
                <Input defaultValue="₹20–25 lakh" />
              </Field>
              <Field label="Desired timeline">
                <Input defaultValue="90 days" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Existing constraints">
                  <Textarea defaultValue="Must integrate with existing SCADA systems, comply with government data practices, and avoid service disruption." />
                </Field>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button
                onClick={() => {
                  setGenerated(true);
                  toast.success("AI suggestions prepared for review");
                }}
              >
                <WandSparkles />
                Generate Challenge with AI
              </Button>
            </div>
          </Surface>
          <Surface title="Before you generate">
            <ul className="space-y-4 text-sm text-muted-foreground">
              {[
                "Describe the operational problem, not a preferred product.",
                "Set a realistic pilot boundary and measurable outcomes.",
                "AI suggestions remain editable until an officer approves them.",
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" />
                  {x}
                </li>
              ))}
            </ul>
          </Surface>
        </div>
      ) : (
        <div className="space-y-5">
          <AIBox title="AI-generated challenge draft">
            <div className="grid gap-5 md:grid-cols-2">
              <Suggestion
                title="Problem Definition"
                text="High levels of unidentified leakage exist across the municipal water pipeline network."
              />
              <Suggestion
                title="Desired Outcome"
                text="Reduce water loss caused by pipeline leakage by at least 20%."
              />
              <Suggestion
                title="Suggested KPIs"
                text="Water loss percentage · Leak detection rate · Average detection time · Cost per kilometer monitored"
              />
              <Suggestion title="Suggested Pilot" text="90 days · 50 km pipeline · Pune Zone 3" />
              <div className="md:col-span-2">
                <Suggestion
                  title="Suggested Evaluation Criteria"
                  text="Technical feasibility · Problem relevance · Detection accuracy · Security · Cost effectiveness · Scalability"
                />
              </div>
            </div>
          </AIBox>
          <Surface>
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="outline" onClick={() => setGenerated(false)}>
                Edit problem
              </Button>
              <Button onClick={() => setPublished(true)}>
                <Check />
                Approve & Publish
              </Button>
            </div>
          </Surface>
          {published && (
            <Surface>
              <div className="flex flex-col items-center py-6 text-center">
                <span className="grid size-12 place-items-center rounded-full bg-success text-success-foreground">
                  <Check />
                </span>
                <h2 className="mt-4 text-xl font-semibold">Challenge published</h2>
                <p className="mt-2 max-w-lg text-sm text-muted-foreground">
                  The approved challenge is now visible to eligible startups. Every AI suggestion
                  and officer edit is recorded in the audit trail.
                </p>
                <div className="mt-5">
                  <NextButton view="discovery">Discover matching startups</NextButton>
                </div>
              </div>
            </Surface>
          )}
        </div>
      )}
    </>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
function Suggestion({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-muted-foreground">{title}</p>
      <p className="mt-1">{text}</p>
    </div>
  );
}
export function ChallengeDetails() {
  return (
    <>
      <PageHeader
        eyebrow="Challenge GP-WTR-2026-014"
        title="AI-Based Water Leakage Detection"
        subtitle="Municipal Water Department · Pune"
        action={<Status tone="green">Active</Status>}
      />
      <Lifecycle active="Challenge" />
      <div className="mb-5 grid gap-3 sm:grid-cols-4">
        <Meta label="Budget" value="₹25 lakh" />
        <Meta label="Timeline" value="90 days" />
        <Meta label="Applications" value="5 eligible" />
        <Meta label="Owner" value="Ananya Sharma" />
      </div>
      <Tabs defaultValue="overview">
        <TabsList className="mb-4 h-auto w-full justify-start overflow-x-auto bg-transparent p-0">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="evaluations">Evaluations</TabsTrigger>
          <TabsTrigger value="pilot">Pilot</TabsTrigger>
          <TabsTrigger value="evidence">Evidence</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <div className="grid gap-5 lg:grid-cols-2">
            <Surface title="Problem & desired outcome">
              <p className="text-sm leading-6 text-muted-foreground">
                Unidentified leakage across 50 km of municipal pipeline causes avoidable water loss
                and reactive maintenance. The pilot should demonstrate at least a 20% reduction
                without service disruption.
              </p>
            </Surface>
            <Surface title="Predefined KPIs">
              <ul className="space-y-3 text-sm">
                {[
                  "Water loss percentage ≤ 25%",
                  "Leak detection rate ≥ 90%",
                  "Average detection time < 24 hours",
                  "Cost per kilometer monitored",
                ].map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check className="size-4 text-success" />
                    {x}
                  </li>
                ))}
              </ul>
            </Surface>
          </div>
        </TabsContent>
        <TabsContent value="applications">
          <Surface title="Eligible applicants">
            <div className="space-y-3">
              {["AquaVision", "PipeSense", "JalAI", "HydroTrack", "LeakLens"].map((n, i) => (
                <div
                  key={n}
                  className="flex items-center justify-between border-b py-3 last:border-0"
                >
                  <div>
                    <p className="font-medium">{n}</p>
                    <p className="text-xs text-muted-foreground">Submitted {8 + i} Sep 2026</p>
                  </div>
                  <Status tone={i === 0 ? "green" : "blue"}>
                    {i === 0 ? "Evaluation complete" : "In review"}
                  </Status>
                </div>
              ))}
            </div>
          </Surface>
        </TabsContent>
        {["evaluations", "pilot", "evidence", "activity"].map((t) => (
          <TabsContent key={t} value={t}>
            <Surface title={(t[0] ?? "").toUpperCase() + t.slice(1)}>
              <p className="text-sm text-muted-foreground">
                This record is linked to the complete traceable lifecycle and authorized activity
                history.
              </p>
            </Surface>
          </TabsContent>
        ))}
      </Tabs>
      <div className="mt-5 flex justify-end">
        <NextButton view="discovery">Review matched startups</NextButton>
      </div>
    </>
  );
}
