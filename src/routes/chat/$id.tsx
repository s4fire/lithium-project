import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Send, Users, MoreHorizontal } from "lucide-react";
import { useSocial } from "@/components/social-provider";
import { Avatar } from "@/components/primitives";
import { people } from "@/lib/demo-data";
export const Route = createFileRoute("/chat/$id")({ component: ChatPage });
function ChatPage() {
  const { id } = Route.useParams();
  const social = useSocial();
  const [draft, setDraft] = useState("");
  const group = id.includes(":");
  const parts = group ? id.split(":") : [];
  const community = group ? social.communities.find(item => item.id === parts[0]) : undefined;
  const person = people.find(item => item.id === id);
  const title = group ? community?.name ?? "Group conversation" : person?.name ?? "Conversation";
  const messages = social.messages[id] ?? [];
  function send(event: FormEvent) {
    event.preventDefault();
    if (!draft.trim()) return;
    if (social.send(id, draft)) setDraft("");
  }
  return <section className="chat-page">
    <header className="chat-header"><Link to="/conversations" className="chat-back" aria-label="Back to conversations"><ArrowLeft size={18}/></Link><span className="chat-header-avatar">{group?<span className="group-avatar"><Users size={18}/></span>:<Avatar id={id} size="md"/>}</span><div><h1>{title}</h1><p>{group ? "#" + (parts[1] ?? "general") + " · " + (community?.members.toLocaleString() ?? 0) + " members" : person?.online ? "Online now" : "Away"}</p></div><button className="chat-more" aria-label="Conversation options"><MoreHorizontal size={20}/></button></header>
    <div className="chat-message-list">{messages.map(message=><article key={message.id} className={"chat-message " + (message.mine?"mine":"")}>{!message.mine&&<Avatar id={message.person} size="sm"/>}<div className="chat-bubble-wrap">{!message.mine&&<strong>{people.find(p=>p.id===message.person)?.name ?? message.person}</strong>}<div className="chat-bubble">{message.body}</div><small>{message.time}</small></div></article>)}{!messages.length&&<div className="conversation-empty"><Users size={24}/><strong>Start the conversation</strong><span>Say hello to get things moving.</span></div>}</div>
    <form className="chat-composer" onSubmit={send}><input value={draft} onChange={event=>setDraft(event.target.value)} placeholder={group ? "Message #" + (parts[1] ?? "general") + "…" : "Write a message…"} aria-label="Write a message"/><button type="submit" disabled={!draft.trim()} aria-label="Send message"><Send size={17}/></button></form>
    <p className="chat-demo-note">Demo conversation · messages stay in this browser session only.</p>
  </section>;
}
