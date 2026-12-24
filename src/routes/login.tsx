import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, ShieldCheck, Users } from "lucide-react";
export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in · Lithium Chats" }, { name: "description", content: "Sign in with AniList to bring your anime communities and conversations together." }] }),
  component: LoginPage,
});
function LoginPage() {
  const clientId = import.meta.env['VITE_ANILIST_CLIENT_ID'] as string | undefined;
  function signIn() {
    if (!clientId) return;
    const state = crypto.randomUUID();
    sessionStorage.setItem("lithium-anilist-oauth-state", state);
    const redirectUri = window.location.origin + "/auth/callback";
    const params = new URLSearchParams({ client_id: clientId, response_type: "token", redirect_uri: redirectUri, state });
    window.location.assign("https://anilist.co/api/v2/oauth/authorize?" + params.toString());
  }
  return <main className="auth-page">
    <div className="auth-top"><a className="auth-brand" href="/login"><span className="auth-brand-mark"><MessageCircle size={19}/></span><span>lithium<span>CHATS</span></span></a><span className="auth-top-note">A quieter place to talk about anime.</span></div>
    <section className="auth-layout">
      <div className="auth-copy"><span className="auth-kicker">YOUR PEOPLE. YOUR ANIME.</span><h1>Good conversations<br/>start with <em>shared stories.</em></h1><p>Keep up with friends, find your group chats and talk about the shows you love — all in one place.</p>
        <div className="auth-benefits"><div><span><MessageCircle size={17}/></span><p><strong>One-to-one chats</strong><small>Pick up right where you left off.</small></p></div><div><span><Users size={17}/></span><p><strong>Group conversations</strong><small>Make room for every fandom.</small></p></div><div><span><ShieldCheck size={17}/></span><p><strong>Your AniList identity</strong><small>Connect through AniList OAuth.</small></p></div></div>
      </div>
      <div className="auth-card"><span className="auth-card-label">WELCOME TO LITHIUM</span><h2>Sign in</h2><p>Use your AniList account to get started.</p>
        <button className="anilist-signin" onClick={signIn} disabled={!clientId}><span className="anilist-mark">A</span><span>Continue with AniList</span><ArrowRight size={17}/></button>
        {!clientId && <div className="auth-config-note"><strong>AniList sign-in needs setup</strong><span>Add <code>VITE_ANILIST_CLIENT_ID</code> to the Vercel preview environment, then register this exact callback URL in your AniList app:</span><code className="callback-url">{window.location.origin + "/auth/callback"}</code></div>}
        <div className="auth-divider"><span/><small>YOUR ACCOUNT STAYS YOURS</small><span/></div><p className="auth-legal">Lithium Chats uses AniList to identify your account. It is an independent community app and is not affiliated with AniList.</p>
      </div>
    </section>
    <footer className="auth-footer"><span>© 2026 Lithium Chats</span><span>Built around the conversations, not the feed.</span></footer>
  </main>;
}
