import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/inbox")({ component: () => <PlaceholderPage eyebrow="FRESH PICKS" title="Recommendations" description="Anime recommendations from your community." /> });
