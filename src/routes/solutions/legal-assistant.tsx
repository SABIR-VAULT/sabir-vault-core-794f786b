import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/LegalAssistant";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/solutions/legal-assistant")({
  head: () => pageHead("/solutions/legal-assistant", "en"),
  component: Page,
});
