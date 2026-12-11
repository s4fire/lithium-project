import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const scenes = () => import("./scenes");
export const CoreScene = lazy(() => scenes().then((m) => ({ default: m.CoreScene })));
export const PhilosophyScene = lazy(() => scenes().then((m) => ({ default: m.PhilosophyScene })));
export const WorkflowScene = lazy(() => scenes().then((m) => ({ default: m.WorkflowScene })));
export const EngineScene = lazy(() => scenes().then((m) => ({ default: m.EngineScene })));
export const MediaScene = lazy(() => scenes().then((m) => ({ default: m.MediaScene })));

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

/** Mounts a 3D scene only once near the viewport; shows a static fallback without WebGL. */
export function LazyScene({ children, fallback, className, eager }: { children: ReactNode; fallback: ReactNode; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "on" | "nogl">("idle");
  useEffect(() => {
    if (!hasWebGL()) { setState("nogl"); return; }
    if (eager) { setState("on"); return; }
    const io = new IntersectionObserver((e) => { if (e[0]?.isIntersecting) { setState("on"); io.disconnect(); } }, { rootMargin: "300px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [eager]);
  return (
    <div ref={ref} className={className}>
      {state === "on" ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}

/** Static, on-brand stand-in for the 3D scenes. */
export function CrystalFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden>
      <svg viewBox="0 0 200 200" className="h-3/5 max-h-80 opacity-80">
        <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="var(--primary)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient></defs>
        <polygon points="100,10 178,55 178,145 100,190 22,145 22,55" fill="none" stroke="url(#lg)" strokeWidth="1.2" />
        <polygon points="100,45 148,72 148,128 100,155 52,128 52,72" fill="none" stroke="var(--accent)" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="12" fill="var(--primary)" opacity="0.8" />
      </svg>
    </div>
  );
}