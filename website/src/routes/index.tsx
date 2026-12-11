import { createFileRoute } from "@tanstack/react-router";
import { Engine, Footer, Hero, Lab, Media, Nav, Philosophy, Status, Workflow } from "@/components/lithium/Sections";
import { useReveal } from "@/components/lithium/useReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Lithium Project — Maximum Functionality. Minimum Waste." },
      { name: "description", content: "The Lithium Project rebuilds Windows applications to be radically efficient while preserving every capability." },
      { property: "og:title", content: "The Lithium Project — Maximum Functionality. Minimum Waste." },
      { property: "og:description", content: "Rebuilding the applications you rely on. Preserving everything that matters." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <Philosophy />
      <Workflow />
      <Lab />
      <Engine />
      <Media />
      <Status />
      <Footer />
    </main>
  );
}