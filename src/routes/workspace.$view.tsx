import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/govpilot/app-shell";
import { Dashboard } from "@/components/govpilot/dashboard";
import { CreateChallenge, ChallengeDetails } from "@/components/govpilot/challenge-flow";
import { Discovery, StartupProfile } from "@/components/govpilot/discovery";
import { Evaluation, EvaluationSummary } from "@/components/govpilot/evaluation";
import { CreatePilot, PilotControl } from "@/components/govpilot/pilot";
import { Evidence, Validation, Report, Scale } from "@/components/govpilot/evidence";
import { Placeholder } from "@/components/govpilot/portals";
export const Route = createFileRoute("/workspace/$view")({
  head: ({ params }) => ({
    meta: [
      { title: `${label(params.view)} — GovPilot` },
      {
        name: "description",
        content: `GovPilot ${label(params.view)} workspace for transparent, evidence-based government innovation procurement.`,
      },
      { property: "og:title", content: `${label(params.view)} — GovPilot` },
      {
        property: "og:description",
        content:
          "Government innovation procurement with human oversight, measurable pilots, and traceable evidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Workspace,
});
function label(value: string) {
  return value.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
function Workspace() {
  const { view } = Route.useParams();
  const content: Record<string, React.ReactNode> = {
    dashboard: <Dashboard />,
    "create-challenge": <CreateChallenge />,
    challenges: <ChallengeDetails />,
    challenge: <ChallengeDetails />,
    discovery: <Discovery />,
    startup: <StartupProfile />,
    evaluation: <Evaluation />,
    "evaluation-summary": <EvaluationSummary />,
    "create-pilot": <CreatePilot />,
    pilot: <PilotControl />,
    evidence: <Evidence />,
    validation: <Validation />,
    report: <Report />,
    scale: <Scale />,
  };
  return <AppShell>{content[view] ?? <Placeholder view={view} />}</AppShell>;
}
