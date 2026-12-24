import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/recommendation-history")({ component: () => <PlaceholderPage eyebrow="YOUR WATCH JOURNEY" title="Recommendation history" description="Keep track of the recommendations you have received." /> });
