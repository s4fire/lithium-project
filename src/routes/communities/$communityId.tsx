import { createFileRoute } from "@tanstack/react-router";
import { useSocial } from "@/components/social-provider";
import { Empty, Heading } from "@/components/primitives";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
export const Route = createFileRoute("/communities/$communityId")({ component: CommunityPage });
function CommunityPage() {
  const { communityId } = Route.useParams();
  const { communities } = useSocial();
  const community = communities.find(item => item.id === communityId);
  if (!community) return <><Heading eyebrow="COMMUNITY" title="Community not found" description="This community may have been removed from the demo."/><Link className="button outline" to="/"><ArrowLeft size={14}/>Back to Discover</Link></>;
  return <><Heading eyebrow={community.category.toUpperCase()} title={community.name} description={community.description}/><div className="community-detail-panel"><div><strong>{community.members.toLocaleString()}</strong><span>members</span></div><div><strong>{community.online}</strong><span>online now</span></div><div><strong>#general</strong><span>sample channel</span></div></div><Empty title="Welcome to the community.">The community page is connected to sample data. Chat channels and live messages are not implemented yet.</Empty><Link className="button outline" to="/"><ArrowLeft size={14}/>Back to Discover</Link></>;
}
