import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/about")({ component: () => <PlaceholderPage eyebrow="ABOUT LITHIUM" title="Good stories. Real connections." description="Lithium Chats is a concept for anime communities, recommendations and conversations." /> });
