import { createFileRoute } from "@tanstack/react-router";
import Page from "@/components/pages/LocalPreCheck";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ua/solutions/local-pre-check")({
  head: () => pageHead("/solutions/local-pre-check", "ua"),
  component: Page,
});
