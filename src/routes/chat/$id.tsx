import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Empty, Heading } from "@/components/primitives";
import { people } from "@/lib/demo-data";
export const Route = createFileRoute("/chat/$id")({ component: ChatPage });
function ChatPage() {
  const { id } = Route.useParams();
  const person = people.find(item => item.id === id);
  return <><Heading eyebrow="DIRECT MESSAGES" title={person ? person.name : "Conversation"} description="A private conversation in your Lithium Chats demo."/><Empty title="Messaging is not connected yet.">This screen is a navigation placeholder. Live messaging and account sync are not available in this prototype.</Empty><Link className="button outline" to="/"><ArrowLeft size={14}/>Back to Discover</Link></>;
}
