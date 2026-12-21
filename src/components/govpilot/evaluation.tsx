import { useState } from "react";
import { toast } from "sonner";
import { Check, FileText, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AIBox, Lifecycle, NextButton, PageHeader, Status, Surface } from "./shared";
const criteria = [
  ["Technical Feasibility", 20],
  ["Problem Relevance", 20],
  ["Innovation", 15],
  ["Security", 15],
  ["Cost Effectiveness", 15],
  ["Scalability", 15],
] as const;
export function Evaluation() {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [conflict, setConflict] = useState("no");
  const complete = criteria.every(([c]) => ratings[c]);
  return (
    <>
      <PageHeader
        eyebrow="Assigned evaluation · Due 12 Oct 2026"
        title="Startup Evaluation"
        subtitle="AI-Based Water Leakage Detection · AquaVision"
        action={
          <Button variant="outline">
            <FileText />
            View Original Proposal
          </Button>
        }
      />
      <Lifecycle active="Evaluation" />
      <AIBox title="AI proposal summary">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <b>Solution</b>
            <p>IoT sensors combined with AI anomaly detection to identify pipeline leaks.</p>
          </div>
          <div>
            <b>Expected outcome</b>
            <p>20–30% reduction in water loss.</p>
          </div>
          <div>
            <b>Evidence found</b>
            <p className="text-success">✓ Previous municipal deployment</p>
            <p className="text-success">✓ Existing IoT integration</p>
            <p className="text-warning-foreground">⚠ Security document requires review</p>
          </div>
        </div>
      </AIBox>
      <Surface
        title="Human Evaluation"
        description="AI assists by summarizing proposals and identifying evidence. Final assessment is performed by authorized human evaluators."
        className="mt-5"
      >
        <div className="space-y-1">
          {criteria.map(([criterion, weight]) => (
            <div
              key={criterion}
              className="grid gap-3 border-b py-4 last:border-0 lg:grid-cols-[1fr_260px_1fr]"
            >
              <div>
                <p className="font-medium">{criterion}</p>
                <p className="text-xs text-muted-foreground">Weight: {weight}%</p>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Button
                    key={n}
                    size="icon"
                    variant={ratings[criterion] === n ? "default" : "outline"}
                    onClick={() => setRatings({ ...ratings, [criterion]: n })}
                  >
                    {n}
                  </Button>
                ))}
              </div>
              <Textarea className="min-h-9" placeholder="Optional comment or evidence reference" />
            </div>
          ))}
        </div>
      </Surface>
      <Surface title="Conflict of Interest Declaration" className="mt-5">
        <p className="mb-4 text-sm">Do you have any conflict of interest with this startup?</p>
        <RadioGroup value={conflict} onValueChange={setConflict} className="flex gap-6">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="no" id="no" />
            <Label htmlFor="no">No conflict</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="yes" id="yes" />
            <Label htmlFor="yes">Declare conflict</Label>
          </div>
        </RadioGroup>
        {conflict === "yes" && (
          <p className="mt-4 flex gap-2 rounded-md bg-warning/10 p-3 text-sm text-warning-foreground">
            <ShieldAlert className="size-4" />
            This evaluation will be reassigned for review.
          </p>
        )}
      </Surface>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="outline" onClick={() => toast.success("Evaluation saved as draft")}>
          Save draft
        </Button>
        <Button
          disabled={!complete || conflict === "yes"}
          onClick={() => toast.success("Human evaluation submitted")}
        >
          Submit Evaluation
        </Button>
        <NextButton view="evaluation-summary">View summary</NextButton>
      </div>
    </>
  );
}
export function EvaluationSummary() {
  const rows = [
    ["Technical", 4, 5, 4],
    ["Relevance", 5, 4, 5],
    ["Security", 3, 4, 3],
    ["Cost", 4, 4, 5],
    ["Scalability", 5, 4, 4],
  ];
  return (
    <>
      <PageHeader
        eyebrow="Authorized decision review"
        title="Evaluation Summary"
        subtitle="Review the underlying human assessments and referenced evidence. GovPilot does not generate a winner."
      />
      <Lifecycle active="Evaluation" />
      <Surface
        title="Multi-evaluator assessment"
        description="Aggregate method: weighted average of submitted human ratings"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="pb-3">Criterion</th>
                <th>Evaluator A</th>
                <th>Evaluator B</th>
                <th>Evaluator C</th>
                <th>Average</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-b last:border-0">
                  <td className="py-4 font-medium">{r[0]}</td>
                  {r.slice(1).map((v, i) => (
                    <td key={i}>{v}/5</td>
                  ))}
                  <td>
                    <b>{((Number(r[1]) + Number(r[2]) + Number(r[3])) / 3).toFixed(1)}</b>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex items-center justify-between rounded-md bg-muted p-4">
          <div>
            <p className="font-medium">Weighted assessment: 4.2 / 5</p>
            <p className="text-xs text-muted-foreground">
              Based on 3 authorized evaluator submissions
            </p>
          </div>
          <Status tone="green">Review complete</Status>
        </div>
      </Surface>
      <div className="mt-5 flex justify-end">
        <NextButton view="create-pilot">Select startup & create pilot</NextButton>
      </div>
    </>
  );
}
