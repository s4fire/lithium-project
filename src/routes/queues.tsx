import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/queues")({ component: () => <PlaceholderPage eyebrow="NEXT UP" title="Watch Next" description="A shared queue for the anime you want to watch." /> });
