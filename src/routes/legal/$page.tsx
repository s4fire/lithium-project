import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Empty, Heading } from "@/components/primitives";
const labels: Record<string,string> = { terms: "Terms", privacy: "Privacy", guidelines: "Community guidelines" };
export const Route = createFileRoute("/legal/$page")({ component: LegalPage });
function LegalPage() {
  const { page } = Route.useParams();
  return <><Heading eyebrow="LITHIUM CHATS" title={labels[page] ?? "Information"} description="Project information for this early prototype."/><Empty title="This document has not been written yet.">No legal terms or privacy policy are published in this demo.</Empty><Link className="button outline" to="/"><ArrowLeft size={14}/>Back to Discover</Link></>;
}
