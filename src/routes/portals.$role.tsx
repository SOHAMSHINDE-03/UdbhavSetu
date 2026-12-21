import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/govpilot/app-shell";
import { Portal } from "@/components/govpilot/portals";
export const Route = createFileRoute("/portals/$role")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.role === "startup" ? "Startup" : "Evaluator"} Portal — GovPilot` },
      {
        name: "description",
        content: "A transparent GovPilot workspace for innovation procurement participants.",
      },
      { property: "og:title", content: "Participant Portal — GovPilot" },
      {
        property: "og:description",
        content: "Track evaluations, milestones, evidence, and outcomes in GovPilot.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortalRoute,
});
function PortalRoute() {
  const { role } = Route.useParams();
  return (
    <AppShell>
      <Portal type={role === "startup" ? "startup" : "evaluator"} />
    </AppShell>
  );
}
