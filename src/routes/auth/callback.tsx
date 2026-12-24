import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
export const Route = createFileRoute("/auth/callback")({ component: AuthCallback });
function AuthCallback() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"checking"|"success"|"error">("checking");
  const [message, setMessage] = useState("Checking your AniList sign-in…");
  useEffect(() => {
    let cancelled = false;
    async function verify() {
      const params = new URLSearchParams(window.location.hash.slice(1));
      const token = params.get("access_token");
      const returnedState = params.get("state");
      const expectedState = sessionStorage.getItem("lithium-anilist-oauth-state");
      if (!token || !returnedState || !expectedState || returnedState !== expectedState) {
        setStatus("error"); setMessage("We couldn't verify that sign-in. Please return and try again."); return;
      }
      try {
        const response = await fetch("https://graphql.anilist.co", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
          body: JSON.stringify({ query: "query { Viewer { id name avatar { large } } }" }),
        });
        if (!response.ok) throw new Error("AniList did not accept this sign-in.");
        const result = await response.json();
        const viewer = result?.data?.Viewer;
        if (!viewer?.name) throw new Error("AniList did not return a profile.");
        if (cancelled) return;
        sessionStorage.setItem("lithium-anilist-access-token", token);
        sessionStorage.setItem("lithium-anilist-user", viewer.name);
        sessionStorage.setItem("lithium-anilist-user-id", String(viewer.id));
        sessionStorage.removeItem("lithium-anilist-oauth-state");
        window.history.replaceState({}, document.title, window.location.pathname);
        setStatus("success"); setMessage("Signed in as " + viewer.name + ". Opening your conversations…");
        window.setTimeout(() => void navigate({ to: "/conversations", replace: true }), 900);
      } catch {
        if (!cancelled) { setStatus("error"); setMessage("AniList couldn't verify this account. Please return and try again."); }
      }
    }
    void verify();
    return () => { cancelled = true; };
  }, [navigate]);
  return <main className="auth-page auth-callback"><div className="auth-card callback-card">{status === "checking" ? <LoaderCircle className="callback-icon spinning" size={28}/> : status === "success" ? <CheckCircle2 className="callback-icon" size={28}/> : <CircleAlert className="callback-icon error" size={28}/>}<h1>{status === "success" ? "You're connected." : status === "error" ? "Sign-in didn't finish." : "Connecting your account"}</h1><p>{message}</p>{status === "error" && <a className="anilist-signin" href="/login">Back to sign in</a>}</div></main>;
}
