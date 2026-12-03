import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/DeathOfDashboards";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ua/insights/death-of-dashboards")({
  head: () => pageHead("/insights/death-of-dashboards", "ua"),
  component: Page,
});
