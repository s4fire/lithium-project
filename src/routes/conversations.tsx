import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/conversations")({ component: () => <PlaceholderPage eyebrow="YOUR UNIVERSE" title="Conversations" description="Pick up where your anime conversations left off." /> });
