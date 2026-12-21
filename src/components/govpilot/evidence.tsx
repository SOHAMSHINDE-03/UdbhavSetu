import { useState } from "react";
import { Check, ChevronRight, Download, FileCheck2, FileText } from "lucide-react";
import { evidenceItems, lifecycle } from "@/lib/govpilot-data";
import { Button } from "@/components/ui/button";
import { Lifecycle, Meta, NextButton, PageHeader, Status, Surface } from "./shared";
export function Evidence() {
  const [selected, setSelected] = useState(6);
  return (
    <>
      <PageHeader
        eyebrow="AquaVision Pilot"
        title="Evidence Library"
        subtitle="A centralized, auditable record connecting claims, decisions, outcomes, and validation."
      />
      <Lifecycle active="Evidence" />
      <div className="grid gap-5 xl:grid-cols-[1.25fr_.75fr]">
        <Surface title="Evidence items" description="4 records · Demo information">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground">
                  <th className="pb-3">Name</th>
                  <th>Type</th>
                  <th>Uploaded by</th>
                  <th>Stage</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {evidenceItems.map((e) => (
                  <tr key={e.name} className="border-b last:border-0">
                    <td className="py-4 font-medium">
                      <FileText className="mr-2 inline size-4 text-primary" />
                      {e.name}
                      <p className="ml-6 text-xs font-normal text-muted-foreground">{e.date}</p>
                    </td>
                    <td>{e.type}</td>
                    <td>{e.owner}</td>
                    <td>{e.stage}</td>
                    <td>
                      <Status tone={e.status === "Verified" ? "green" : "amber"}>{e.status}</Status>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Surface>
        <Surface title="Categories">
          <div className="grid grid-cols-2 gap-2">
            {[
              "Challenge Documents",
              "Startup Documents",
              "Evaluation Evidence",
              "Pilot Data",
              "KPI Evidence",
              "Validation Reports",
              "Contracts",
              "Compliance Documents",
            ].map((x, i) => (
              <button key={x} className="rounded-md border p-3 text-left hover:border-primary">
                <p className="text-sm font-medium">{x}</p>
                <p className="mt-1 text-xs text-muted-foreground">{i + 1} items</p>
              </button>
            ))}
          </div>
        </Surface>
      </div>
      <Surface
        title="Evidence Trail"
        description="Select any lifecycle node to inspect its decisions and supporting records."
        className="mt-5"
      >
        <div className="overflow-x-auto pb-2">
          <div className="flex min-w-[900px] items-center">
            {[
              "Government Problem",
              "Challenge Definition",
              "Startup Proposal",
              "Human Evaluation",
              "Pilot Agreement",
              "Pilot Execution",
              "KPI Results",
              "Independent Validation",
              "Procurement / Scale Review",
            ].map((node, i) => (
              <div key={node} className="flex flex-1 items-center">
                <button
                  onClick={() => setSelected(i)}
                  className={`min-h-20 w-full rounded-md border p-2 text-xs font-medium transition ${selected === i ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:border-primary"}`}
                >
                  {node}
                </button>
                {i < 8 && <ChevronRight className="mx-1 size-4 text-muted-foreground" />}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-4 border-t pt-5 sm:grid-cols-4">
          <Meta label="Selected record" value={lifecycle[selected] ?? "Evidence"} />
          <Meta label="Documents" value="3 verified files" />
          <Meta label="Decision" value="Officer approved" />
          <Meta label="Responsible person" value="Ananya Sharma" />
        </div>
      </Surface>
      <div className="mt-5 flex justify-end">
        <NextButton view="validation">Review Independent Validation</NextButton>
      </div>
    </>
  );
}
export function Validation() {
  return (
    <>
      <PageHeader
        eyebrow="Independent review · National Water Lab"
        title="Pilot Validation"
        subtitle="AquaVision · Pune Zone 3"
        action={<Status tone="green">Verified</Status>}
      />
      <Lifecycle active="Validation" />
      <div className="grid gap-5 md:grid-cols-2">
        <Surface title="Startup Reported Result">
          <Meta
            label="Water loss reduction"
            value={<span className="text-3xl font-semibold">31%</span>}
          />
          <p className="mt-4 text-sm text-muted-foreground">
            Calculated from the approved baseline and final startup-submitted dataset.
          </p>
        </Surface>
        <Surface title="Independent Validation">
          <Meta
            label="Verified reduction"
            value={<span className="text-3xl font-semibold text-success">29%</span>}
          />
          <p className="mt-4 text-sm text-muted-foreground">
            Recalculated by National Water Lab using source meter data and approved methodology.
          </p>
        </Surface>
      </div>
      <Surface title="Evidence used for validation" className="mt-5">
        <div className="grid gap-3 sm:grid-cols-3">
          {["Water_Baseline_Audit.xlsx", "Pilot_Month_3_Report.pdf", "Raw_Meter_Extract.csv"].map(
            (x) => (
              <div key={x} className="flex items-center gap-3 rounded-md border p-3">
                <FileCheck2 className="size-5 text-success" />
                <div>
                  <p className="text-sm font-medium">{x}</p>
                  <p className="text-xs text-muted-foreground">Checksum verified</p>
                </div>
              </div>
            ),
          )}
        </div>
        <div className="mt-5 rounded-md bg-muted p-4">
          <p className="text-xs font-semibold uppercase text-muted-foreground">
            Validator Comments
          </p>
          <p className="mt-2 text-sm">
            Results are consistent with the submitted baseline and pilot data. The two-point
            variance reflects excluded maintenance outages.
          </p>
        </div>
      </Surface>
      <div className="mt-5 flex justify-end">
        <NextButton view="report">Open Completion Report</NextButton>
      </div>
    </>
  );
}
export function Report() {
  const sections = [
    "Executive Summary",
    "Original Problem",
    "Challenge Requirements",
    "Selected Startup",
    "Pilot Scope",
    "KPIs",
    "Results",
    "Evidence",
    "Independent Validation",
    "Risks",
    "Cost",
    "Lessons Learned",
    "Next-Step Procurement / Scale Review",
  ];
  return (
    <>
      <PageHeader
        eyebrow="Report preview · PIL-2026-007"
        title="Pilot Completion Report"
        subtitle="AI-Based Water Leakage Detection · AquaVision"
        action={
          <Button>
            <Download />
            Generate Report
          </Button>
        }
      />
      <Lifecycle active="Validation" />
      <div className="mx-auto max-w-4xl rounded-lg border bg-card shadow-panel">
        <div className="border-b p-8">
          <p className="text-xs font-semibold uppercase text-primary">Municipal Water Department</p>
          <h2 className="mt-2 text-2xl font-semibold">Pilot Completion Report</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Prepared 23 September 2026 · Demo record
          </p>
        </div>
        <div className="p-8">
          <div className="mb-8 grid gap-4 sm:grid-cols-4">
            <Meta label="Outcome" value={<Status tone="green">Validated</Status>} />
            <Meta label="Water loss" value="29% reduction" />
            <Meta label="Evidence" value="92% complete" />
            <Meta label="Risk" value="Low" />
          </div>
          {sections.map((s, i) => (
            <div key={s} className="border-t py-5">
              <h3 className="font-semibold">
                {i + 1}. {s}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {i === 0
                  ? "The controlled 90-day pilot exceeded predefined water-loss and leak-detection targets. Independent validation supports progression to an authorized scale review."
                  : "This section references approved scope, submitted records, evaluator notes, and verified evidence in the GovPilot audit trail."}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex justify-end">
        <NextButton view="scale">Proceed to Scale Review</NextButton>
      </div>
    </>
  );
}
export function Scale() {
  return (
    <>
      <PageHeader
        eyebrow="Authorized decision support"
        title="Pilot Completion Review"
        subtitle="GovPilot prepares evidence for the applicable procurement pathway. It does not select a procurement winner."
      />
      <Lifecycle active="Scale" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ["Pilot Outcome", "Validated"],
          ["Water Loss", "29% reduction"],
          ["Leak Detection", "94%"],
          ["Evidence Completeness", "92%"],
          ["Risks", "Low"],
        ].map(([l, v]) => (
          <div key={l} className="rounded-lg border bg-card p-4">
            <p className="text-xs text-muted-foreground">{l}</p>
            <p className="mt-2 text-lg font-semibold">{v}</p>
          </div>
        ))}
      </div>
      <Surface
        title="Next-Step Options"
        description="An authorized officer must review evidence and record the decision."
        className="mt-5"
      >
        <div className="grid gap-3 md:grid-cols-2">
          {[
            "Proceed to applicable procurement review",
            "Extend pilot",
            "Request additional evidence",
            "Close pilot",
          ].map((x, i) => (
            <button
              key={x}
              className="flex items-center justify-between rounded-md border p-4 text-left hover:border-primary hover:bg-muted"
            >
              <div>
                <p className="font-medium">{x}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {i === 0
                    ? "Prepare the validated evidence package and approval record."
                    : "Record rationale and notify participating stakeholders."}
                </p>
              </div>
              <ChevronRight className="size-4" />
            </button>
          ))}
        </div>
      </Surface>
    </>
  );
}
