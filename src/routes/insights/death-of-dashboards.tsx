import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/DeathOfDashboards";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/insights/death-of-dashboards")({
  head: () => pageHead("/insights/death-of-dashboards", "en"),
  component: Page,
});
