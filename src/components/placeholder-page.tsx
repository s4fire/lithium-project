import { Link } from "@tanstack/react-router";
import { ArrowLeft, Compass } from "lucide-react";
import { Empty, Heading } from "@/components/primitives";

export function PlaceholderPage({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <section className="placeholder-page">
    <Heading eyebrow={eyebrow} title={title} description={description} />
    <Empty title="This part of the demo is still being built.">
      The navigation now works, but this feature does not have its own screen or live data yet.
    </Empty>
    <Link className="button outline" to="/"><ArrowLeft size={14}/>Back to Discover</Link>
  </section>;
}
