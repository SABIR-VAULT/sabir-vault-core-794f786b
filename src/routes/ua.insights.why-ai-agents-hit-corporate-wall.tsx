import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/AiAgentsWall";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ua/insights/why-ai-agents-hit-corporate-wall")({
  head: () => pageHead("/insights/why-ai-agents-hit-corporate-wall", "ua"),
  component: Page,
});