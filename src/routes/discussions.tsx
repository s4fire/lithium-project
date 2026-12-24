import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/discussions")({ component: () => <PlaceholderPage eyebrow="COMMUNITY CHATTER" title="Anime discussions" description="Join conversations about the shows everyone is watching." /> });
