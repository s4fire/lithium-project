import { useCallback, useEffect, useRef, useState } from "react";
import { BENCHMARKS, ENGINE_PARTS, MEDIA_GOALS, REPO, STAGES, STATUS_LABEL, type StageStatus } from "@/lib/lithium-data";
import { CoreScene, CrystalFallback, EngineScene, LazyScene, MediaScene, PhilosophyScene } from "./LazyScene";
import { WorkflowMenu, type WorkflowMenuHandle } from "./BandMenu";
import { GlassTabs } from "./GlassTabs";
import { mountGlassTabs } from "@/tweakit/glass-tabs/src/glass-tabs";
import "@/tweakit/glass-tabs/src/styles.css";
import options from "@/tweakit/glass-tabs/glass-tabs.options.js";
const SECTIONS = ["philosophy", "workflow", "lab", "engine", "media", "status"] as const;

export function Nav() {
  const [solid, setSolid] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  // The glass tabs make the header taller, so anchors and scrolling keep its full height clear.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);

    // Mount the Tweakit Glass Tabs asset and wire its scroll-spy (client only).
    let controller: ReturnType<typeof mountGlassTabs> | null = null;
    let raf = 0;
    let activeRef = 0;
    let suppressScroll = false;
    let lastClick = 0;
        const host = el.querySelector(".glass-tabs-host") as HTMLElement | null;
    if (host && typeof window !== "undefined") {
      const scrollToSection = (id: string) => {
        const target = document.getElementById(id);
        if (!target) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const offset = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 8;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: still ? "instant" : "smooth" });
      };
      controller = mountGlassTabs(host, {
        ...options,
        onChange: (index: number) => {
          if (suppressScroll) return;
          if (Date.now() - lastClick < 900) return;
          lastClick = Date.now();
          scrollToSection((SECTIONS[index] ?? SECTIONS[0]) as string);
        },
      });
      const updateActive = () => {
        raf = 0;
        if (Date.now() - lastClick < 900) return;
        const headerH = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 40;
        let next = 0;
        for (let i = 0; i < SECTIONS.length; i++) {
          const section = document.getElementById(SECTIONS[i]!);
          if (!section) continue;
          if (section.getBoundingClientRect().top <= headerH) next = i;
        }
        if (next === activeRef) return;
        activeRef = next;
        suppressScroll = true;
        controller?.select(next);
        suppressScroll = false;
      };
      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(updateActive);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      updateActive();

      return () => {
        ro.disconnect();
        window.removeEventListener("scroll", onScroll);
        if (raf) cancelAnimationFrame(raf);
        controller?.destroy();
      };
    }
    return () => ro.disconnect();
  }, []);
  return (
    <header ref={header} className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "glass border-x-0 border-t-0" : ""}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 font-display text-sm tracking-[0.3em]">
          <span className="inline-block h-3 w-3 rotate-45 border border-primary bg-primary/30" aria-hidden /> LITHIUM
        </a>
                {/* Projects dropdown: Prompt No. 3 adds it beside these tabs. */}
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <GlassTabs />
          <a href={REPO} target="_blank" rel="noreferrer" className="shrink-0 rounded-full border border-primary/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary transition hover:glow-cyan">GitHub</a>
        </div>
      </nav>
    </header>
  );
}

function SectionHead({ n, eyebrow, title, children }: { n: string; eyebrow: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-3xl text-center">
      <p className="eyebrow">{n} — {eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-muted-foreground md:text-lg">{children}</p>}
    </div>
  );
}

/* 1 Hero */
export function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden scroll-mt-24">
      <div className="tech-grid absolute inset-0" aria-hidden />
      <LazyScene eager className="absolute inset-0" fallback={<CrystalFallback />}><CoreScene variant="hero" /></LazyScene>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" aria-hidden />
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-5 pb-24 text-center md:justify-center md:pb-0">
        <p className="eyebrow">The Lithium Project</p>
        <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
          <span className="block">MAXIMUM FUNCTIONALITY.</span>
          <span className="text-gradient block">MINIMUM WASTE.</span>
        </h1>
        <p className="mt-6 max-w-xl text-muted-foreground md:text-lg">
          Rebuilding the applications you rely on. Preserving everything that matters. Removing everything that gets in the way.
        </p>
      </div>
      <a href="#philosophy" className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground" aria-label="Scroll to philosophy">
        <span className="flex h-9 w-5 justify-center rounded-full border border-muted-foreground/50 pt-1.5"><span className="animate-scrolldot h-1.5 w-1 rounded-full bg-primary" /></span>
        Scroll
      </a>
    </section>
  );
}

/* 2 Philosophy */
export function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  const steps = [["Unnecessary processing", "disappears", "bg-destructive"], ["Inefficient implementations", "become optimised", "bg-warn"], ["Functionality", "remains intact", "bg-primary"], ["Performance", "improves", "bg-accent"]];
  return (
    <section id="philosophy" ref={ref} className="relative scroll-mt-24 py-28 md:py-40">
      <SectionHead n="01" eyebrow="The philosophy" title={<>Performance should never come at the cost of <span className="text-primary">capability.</span></>} />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.4fr_1fr]">
        <LazyScene className="h-[380px] md:h-[520px]" fallback={<CrystalFallback />}><PhilosophyScene sectionRef={ref} /></LazyScene>
        <ol className="space-y-4">
          {steps.map(([a, b, c], i) => (
            <li key={a} className="reveal glass flex items-center gap-4 rounded-lg p-5" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${c}`} aria-hidden />
              <p><span className="font-semibold">{a}</span> <span className="text-muted-foreground">{b}.</span></p>
            </li>
          ))}
          <p className="reveal pt-2 font-mono text-xs text-muted-foreground">Scroll to watch the application streamline. Red blocks: waste. Amber: slow. Cyan: functionality kept.</p>
        </ol>
      </div>
    </section>
  );
}

/* 3 Workflow */
export function Workflow() {
  const menu = useRef<WorkflowMenuHandle>(null);
  const mirror = useCallback((index: number | null) => {
    const url = index === null ? window.location.pathname + window.location.search : `#stage-${index + 1}`;
    window.history.replaceState(window.history.state, "", url);
  }, []);
  // Deep links: #stage-1 … #stage-9 open that band inside the menu.
  useEffect(() => {
    const open = () => {
      const m = /^#stage-([1-9])$/.exec(window.location.hash);
      if (m) menu.current?.openStage(Number(m[1]) - 1);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return (
    <section id="workflow" className="relative scroll-mt-24 overflow-hidden bg-card/40 py-24 md:py-32">
      <div className="tech-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="relative">
        <SectionHead n="02" eyebrow="Development workflow" title="Nine stages. One engineered path.">Open the workflow menu and pick a band to read its stage.</SectionHead>
        <div className="mx-auto max-w-7xl px-5">
          <WorkflowMenu ref={menu} onStageChange={mirror} />
        </div>
      </div>
    </section>
  );
}

/* 4 Lab */
function useInView<T extends Element>() {
  const ref = useRef<T>(null); const [v, setV] = useState(false);
  useEffect(() => { const io = new IntersectionObserver((e) => { if (e[0]?.isIntersecting) setV(true); }, { threshold: 0.2 }); if (ref.current) io.observe(ref.current); return () => io.disconnect(); }, []);
  return [ref, v] as const;
}
export function Lab() {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [mode, setMode] = useState<"both" | "original" | "optimised">("both");
  const [sel, setSel] = useState(0);
  const m = BENCHMARKS.metrics[sel]!;
  return (
    <section id="lab" className="relative scroll-mt-24 py-28 md:py-40">
      <SectionHead n="03" eyebrow="Performance laboratory" title={<>Measured, not <span className="text-accent">claimed.</span></>}>
        Every number here is an illustrative placeholder, indexed to 100 for the original. Real measurements replace them as Stage 1 produces them.
      </SectionHead>
      <div ref={ref} className="mx-auto max-w-7xl px-5">
        {!BENCHMARKS.measured && <p className="mx-auto mb-8 w-fit rounded-full border border-warn/50 bg-warn/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-warn">Illustrative placeholder values — not benchmark results</p>}
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="glass rounded-xl p-6 md:p-8 [perspective:1200px]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs text-muted-foreground">{BENCHMARKS.app} · index (original = 100)</p>
              <div className="flex rounded-full border p-1 font-mono text-[11px]" role="radiogroup" aria-label="Comparison mode">
                {(["both", "original", "optimised"] as const).map((k) => <button key={k} role="radio" aria-checked={mode === k} onClick={() => setMode(k)} className={`rounded-full px-3 py-1 capitalize ${mode === k ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{k}</button>)}
              </div>
            </div>
            <div className="space-y-3 [transform:rotateX(8deg)]">
              {BENCHMARKS.metrics.map((x, i) => {
                const max = Math.max(x.original, x.optimised);
                return (
                  <button key={x.key} onClick={() => setSel(i)} className={`grid w-full grid-cols-[8.5rem_1fr] items-center gap-3 rounded-md p-2 text-left transition ${sel === i ? "bg-primary/5 ring-1 ring-primary/40" : "hover:bg-muted/40"}`}>
                    <span className="text-xs text-muted-foreground">{x.label}</span>
                    <span className="space-y-1">
                      {mode !== "optimised" && <span className="block h-2 rounded-full bg-muted-foreground/40 transition-all duration-1000" style={{ width: seen ? `${(x.original / max) * 100}%` : "0%" }} />}
                      {mode !== "original" && <span className="block h-2 rounded-full bg-gradient-to-r from-accent to-primary transition-all delay-300 duration-1000" style={{ width: seen ? `${(x.optimised / max) * 100}%` : "0%" }} />}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-6 flex gap-5 font-mono text-[11px] text-muted-foreground"><span className="flex items-center gap-2"><i className="h-2 w-4 rounded bg-muted-foreground/40" />Original</span><span className="flex items-center gap-2"><i className="h-2 w-4 rounded bg-primary" />Optimised target</span></div>
          </div>
          <div className="space-y-6">
            <Gauge metric={m} seen={seen} />
            <div className="glass rounded-xl p-6 glow-cyan">
              <p className="eyebrow">Cold-start objective</p>
              <p className="mt-3 font-display text-4xl font-bold md:text-5xl"><span className="text-primary">5×</span> FASTER COLD START</p>
              <p className="mt-3 text-sm text-muted-foreground">The target — not a result. Achieved without removing a single capability the original offers.</p>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="glass rounded-xl p-6"><p className="eyebrow text-accent">Warm start</p><p className="mt-3">Warm starts should feel instantaneous — the app is simply ready.</p></div>
          <div className="glass rounded-xl p-6"><p className="eyebrow text-accent">Background process</p><p className="mt-3">Always optional. Off means off. On means a near-zero idle footprint.</p></div>
        </div>
      </div>
    </section>
  );
}
function Gauge({ metric, seen }: { metric: (typeof BENCHMARKS.metrics)[number]; seen: boolean }) {
  const r = 70, C = Math.PI * r;
  const ratio = metric.lowerIsBetter ? metric.optimised / metric.original : metric.original / metric.optimised;
  return (
    <div className="glass rounded-xl p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{metric.label} · placeholder</p>
      <svg viewBox="0 0 180 100" className="mx-auto mt-2 w-full max-w-xs" role="img" aria-label={`${metric.label}: optimised ${metric.optimised} vs original ${metric.original} (index)`}>
        <path d={`M20 90 A${r} ${r} 0 0 1 160 90`} fill="none" stroke="var(--muted)" strokeWidth="10" strokeLinecap="round" />
        <path d={`M20 90 A${r} ${r} 0 0 1 160 90`} fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={seen ? 0 : C} style={{ transition: "stroke-dashoffset 1s" }} />
        <path d={`M20 90 A${r} ${r} 0 0 1 160 90`} fill="none" stroke="var(--primary)" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={seen ? C * (1 - ratio) : C} style={{ transition: "stroke-dashoffset 1.2s .2s" }} />
        <text x="90" y="80" textAnchor="middle" fill="var(--foreground)" fontSize="22" fontFamily="Unbounded">{metric.optimised}</text>
        <text x="90" y="96" textAnchor="middle" fill="var(--muted-foreground)" fontSize="8" fontFamily="JetBrains Mono">vs {metric.original} original · {metric.lowerIsBetter ? "lower" : "higher"} is better</text>
      </svg>
    </div>
  );
}

/* 5 Engine */
export function Engine() {
  const [sel, setSel] = useState<string | null>("core");
  const part = ENGINE_PARTS.find((p) => p.id === sel);
  return (
    <section id="engine" className="relative scroll-mt-24 overflow-hidden py-28 md:py-40">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--accent)_14%,transparent),transparent_65%)]" aria-hidden />
      <div className="relative">
        <SectionHead n="04" eyebrow="Engineering environment" title={<>Improve the implementation. <span className="text-primary">Keep the features.</span></>}>Select a component to inspect its role. Pulses show information flowing through the application.</SectionHead>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-[1.6fr_1fr]">
          <LazyScene className="h-[420px] md:h-[560px]" fallback={<CrystalFallback />}><EngineScene selected={sel} onSelect={setSel} /></LazyScene>
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {ENGINE_PARTS.map((p) => <button key={p.id} onClick={() => setSel(p.id)} aria-pressed={sel === p.id} className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition ${sel === p.id ? "border-primary text-primary glow-cyan" : "text-muted-foreground hover:border-primary/40"}`}>{p.name}</button>)}
            </div>
            {part && (
              <div key={part.id} className="glass mt-2 rounded-xl p-6 animate-in fade-in zoom-in-95 duration-300">
                <p className={`eyebrow ${part.color === "violet" ? "text-accent" : ""}`}>Component</p>
                <h3 className="mt-2 font-display text-2xl">{part.name}</h3>
                <p className="mt-4 text-muted-foreground">{part.role}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6 Media */
export function Media() {
  return (
    <section id="media" className="relative scroll-mt-24 bg-card/40 py-28 md:py-40">
      <SectionHead n="05" eyebrow="First project" title={<>Windows 11 <span className="text-gradient">Media Player</span></>}>The first application under investigation.</SectionHead>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.4fr_1fr]">
        <LazyScene className="h-[340px] md:h-[480px]" fallback={<CrystalFallback />}><MediaScene /></LazyScene>
        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Intended direction</p>
          <ul className="space-y-2">
            {MEDIA_GOALS.map((g, i) => (
              <li key={g.label} className="reveal flex items-center justify-between rounded-lg border p-4 transition hover:border-primary/40" style={{ transitionDelay: `${i * 80}ms` }}>
                <span>{g.label}</span>
                <span className="rounded-full border border-accent/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">{g.state === "planned" ? "Planned" : "Implemented"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-xs text-muted-foreground">Nothing is implemented yet. Every item above is a planned improvement.</p>
        </div>
      </div>
    </section>
  );
}

/* 7 Status */
const STATUS_STYLE: Record<StageStatus, string> = { "not-started": "border-border text-muted-foreground", "in-progress": "border-primary text-primary", completed: "border-ok text-ok", "needs-testing": "border-warn text-warn" };
export function Status() {
  const counts = STAGES.reduce<Record<string, number>>((a, s) => ({ ...a, [s.status]: (a[s.status] ?? 0) + 1 }), {});
  return (
    <section id="status" className="relative scroll-mt-24 py-28 md:py-40">
      <SectionHead n="06" eyebrow="Project status" title="Where things actually stand." />
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-6 flex flex-wrap justify-center gap-3">
          {(Object.keys(STATUS_LABEL) as StageStatus[]).map((k) => <span key={k} className={`rounded-full border px-3 py-1 font-mono text-[11px] ${STATUS_STYLE[k]}`}>{STATUS_LABEL[k]} · {counts[k] ?? 0}</span>)}
        </div>
        <ol className="divide-y overflow-hidden rounded-xl border">
          {STAGES.map((s) => (
            <li key={s.id} className="flex items-center gap-4 bg-card/40 px-5 py-4 transition hover:bg-card">
              <span className="font-mono text-xs text-muted-foreground">{String(s.id).padStart(2, "0")}</span>
              <span className="flex-1">{s.title}</span>
              <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${STATUS_STYLE[s.status]}`}>{STATUS_LABEL[s.status]}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 8 Footer */
export function Footer() {
  const links = [["GitHub repository", REPO], ["Development workflow", `${REPO}#readme`], ["Project rules", REPO], ["Performance standards", REPO]];
  return (
    <footer className="relative h-[90svh] min-h-[560px] overflow-hidden border-t">
      <LazyScene className="absolute inset-0" fallback={<CrystalFallback />}><CoreScene variant="footer" /></LazyScene>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" aria-hidden />
      <div className="relative z-10 flex h-full flex-col items-center justify-end px-5 pb-14 text-center">
        <h2 className="font-display text-4xl font-bold tracking-[0.2em] md:text-6xl">PROJECT LITHIUM</h2>
        <p className="mt-4 text-muted-foreground">Maximum Functionality. Minimum Waste.</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em]">
          {links.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noreferrer" className="text-muted-foreground transition hover:text-primary">{l} ↗</a></li>)}
        </ul>
      </div>
    </footer>
  );
}