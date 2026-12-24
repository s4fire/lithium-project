import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/settings")({ component: () => <PlaceholderPage eyebrow="YOUR SPACE" title="Settings" description="Personalise your Lithium Chats experience." /> });
