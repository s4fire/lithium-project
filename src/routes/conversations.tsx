import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MessageCircle, Users, Search, Plus, ArrowUpRight } from "lucide-react";
import { useSocial } from "@/components/social-provider";
import { Avatar } from "@/components/primitives";
import { people } from "@/lib/demo-data";
export const Route = createFileRoute("/conversations")({ component: ConversationsPage });
function ConversationsPage() {
  const social = useSocial();
  const [filter, setFilter] = useState<"all"|"direct"|"groups">("all");
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const direct = people.filter(person => social.friends.includes(person.id) && !social.blocked.includes(person.id)).map(person => {
      const messages = social.messages[person.id] ?? [];
      const last = messages[messages.length - 1];
      return { id: person.id, title: person.name, subtitle: last?.body ?? "Start a conversation", time: last?.time ?? "", avatar: person.id, kind: "direct" as const, online: person.online, unread: person.id === "luna" };
    });
    const groups = social.communities.filter(community => community.joined).map(community => {
      const key = community.id + ":general";
      const messages = social.messages[key] ?? [];
      const last = messages[messages.length - 1];
      const sender = last?.person === "you" ? "You" : people.find(p => p.id === last?.person)?.name ?? last?.person;
      return { id: key, title: community.name, subtitle: last ? sender + ": " + last.body : "No messages yet — say hello", time: last?.time ?? "", avatar: "", kind: "groups" as const, online: community.online > 0, unread: community.id === "anime-cafe" };
    });
    return [...direct, ...groups].filter(row => (filter === "all" || row.kind === filter) && (row.title + " " + row.subtitle).toLowerCase().includes(query.toLowerCase()));
  }, [social, filter, query]);
  return <section className="conversations-page">
    <header className="conversations-heading"><div><span className="page-eyebrow">YOUR INBOX</span><h1>Conversations</h1><p>Your people, all in one place.</p></div><Link to="/friends" className="new-chat-button"><Plus size={16}/>New chat</Link></header>
    <div className="conversation-layout">
      <div className="conversation-list-panel">
        <label className="conversation-search"><Search size={16}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search conversations" aria-label="Search conversations"/></label>
        <div className="conversation-filters"><button className={filter==="all"?"active":""} onClick={()=>setFilter("all")}>All</button><button className={filter==="direct"?"active":""} onClick={()=>setFilter("direct")}>Direct</button><button className={filter==="groups"?"active":""} onClick={()=>setFilter("groups")}>Groups</button></div>
        <div className="conversation-list">{rows.map(row=><Link key={row.id} to="/chat/$id" params={{id:row.id}} className="conversation-row"><span className="conversation-avatar">{row.kind==="direct"?<Avatar id={row.avatar} size="lg"/>:<span className="group-avatar"><Users size={19}/></span>}{row.online&&<i/>}</span><span className="conversation-row-copy"><strong>{row.title}</strong><small>{row.subtitle}</small></span><span className="conversation-row-meta">{row.time&&<small>{row.time}</small>}{row.unread&&<i/>}</span></Link>)}{!rows.length&&<div className="conversation-empty"><MessageCircle size={23}/><strong>No conversations found</strong><span>Try another search or start a new chat.</span></div>}</div>
      </div>
      <aside className="conversation-welcome"><div className="welcome-icon"><MessageCircle size={23}/></div><span className="page-eyebrow">A GOOD PLACE TO START</span><h2>Make time for<br/>your people.</h2><p>Choose a conversation to jump back in, or start something new with a friend or a community.</p><Link to="/friends" className="welcome-link">Find people <ArrowUpRight size={15}/></Link><div className="welcome-people">{people.filter(p=>social.friends.includes(p.id)).slice(0,4).map(person=><Avatar key={person.id} id={person.id} size="md"/>)}</div></aside>
    </div>
  </section>;
}
