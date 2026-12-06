import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/LegalAssistant";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ua/solutions/legal-assistant")({
  head: () => pageHead("/solutions/legal-assistant", "ua"),
  component: Page,
});
