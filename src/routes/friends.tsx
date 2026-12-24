import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/placeholder-page";
export const Route = createFileRoute("/friends")({ component: () => <PlaceholderPage eyebrow="YOUR PEOPLE" title="Friends" description="Find people who share your favourite stories." /> });
