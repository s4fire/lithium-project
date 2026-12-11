import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type CSSProperties } from "react";
import { mountBandMenu } from "@/tweakit/band-menu/src/band-menu";
import options from "@/tweakit/band-menu/band-menu.options.js";
import "@/tweakit/band-menu/src/styles.css";
import { STAGES, type Stage } from "@/lib/lithium-data";

export type WorkflowMenuHandle = {
  /** Open the menu with one stage band expanded. */
  openStage: (index: number) => void;
};

type Props = {
  /** Called when a stage opens (0–8) or when the reader returns to the list (null). */
  onStageChange?: (index: number | null) => void;
};

// The asset picks dark ink on light bands, so the stage text must match it.
function bandInk(hex: string | undefined) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex ?? "");
  if (!match) return "#ffffff";
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(match[1]!.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) < 3 ? `color-mix(in srgb, ${hex} 10%, #000)` : "#ffffff";
}

function StageContent({ stage, onGo }: { stage: Stage; onGo: (index: number) => void }) {
  return (
    <div className="mx-auto grid min-h-full max-w-5xl content-center gap-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">Stage {stage.id} / 9</p>
        <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-4xl">{stage.title}</h3>
        <p className="mt-4 max-w-lg text-sm leading-relaxed opacity-85 md:text-base">{stage.summary}</p>
        <div className="mt-6 h-1 w-full max-w-sm overflow-hidden rounded-full" style={{ backgroundColor: "color-mix(in srgb, currentColor 25%, transparent)" }}>
          <div className="stage-bar h-full rounded-full bg-current" style={{ width: `${(stage.id / 9) * 100}%` }} />
        </div>
        <p className="mt-2 font-mono text-[11px] opacity-70">Position in workflow: {stage.id} of 9</p>
      </div>
      <div className="space-y-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">Objectives</p>
          <ul className="mt-3 space-y-2">
            {stage.objectives.map((objective) => (
              <li key={objective} className="flex gap-3 text-sm"><span className="mt-2 h-px w-3 shrink-0 bg-current" />{objective}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">Expected output</p>
          <p className="mt-2 text-sm">{stage.output}</p>
        </div>
        <div className="flex gap-2 pt-1">
          <button type="button" onClick={() => onGo(Math.max(0, stage.id - 2))} disabled={stage.id === 1}
            className="rounded-full px-4 py-2 font-mono text-xs transition disabled:opacity-30"
            style={{ border: "1px solid color-mix(in srgb, currentColor 45%, transparent)" }}>← Prev</button>
          <button type="button" onClick={() => onGo(Math.min(8, stage.id))} disabled={stage.id === 9}
            className="rounded-full px-4 py-2 font-mono text-xs transition disabled:opacity-30"
            style={{ border: "1px solid color-mix(in srgb, currentColor 45%, transparent)" }}>Next →</button>
        </div>
      </div>
    </div>
  );
}

const COLOURS = options as unknown as Record<string, string>;

/**
 * Nine-stage workflow menu, inline in the Workflow section.
 * It is not fixed: the page scrolls to it. The "View workflow" button opens the
 * nine bands, and a chosen band grows and shows that stage inside the menu.
 */
export const WorkflowMenu = forwardRef<WorkflowMenuHandle, Props>(function WorkflowMenu({ onStageChange }, ref) {
  const container = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const menu = useRef<ReturnType<typeof mountBandMenu> | null>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const shownRef = useRef<number | null>(null);
  const [controls, setControls] = useState<string>();
  const notify = useRef(onStageChange);
  notify.current = onStageChange;
  const wasOpen = useRef(false);

  // React commits after the asset closes, so return focus once the opener is visible again.
  useEffect(() => {
    if (wasOpen.current && !open) openButton.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const show = (index: number | null) => {
      setActive(index);
      notify.current?.(index);
    };
    const mounted = mountBandMenu(node, {
      ...options,
      onOpenChange: ({ open: next }) => setOpen(next),
      onSelect: ({ index }) => show(index),
    });
    menu.current = mounted;
    setControls(mounted.root.querySelector("nav")?.id);

    // The asset's back button and Escape leave the stage; mirror that to the page.
    const onClick = (event: Event) => {
      if ((event.target as Element | null)?.closest(".bm-back")) show(null);
    };
    const onKey = (event: Event) => {
      if ((event as KeyboardEvent).key === "Escape" && mounted.getState().section >= 0) show(null);
    };
    // Listen on the whole widget, so Escape works from the stage content too.
    const box = container.current;
    box?.addEventListener("click", onClick, { capture: true });
    box?.addEventListener("keydown", onKey, { capture: true });
    return () => {
      box?.removeEventListener("click", onClick, { capture: true });
      box?.removeEventListener("keydown", onKey, { capture: true });
      mounted.destroy();
      menu.current = null;
    };
  }, []);

  // Keep the open band in step with the page state (deep link, prev and next).
  useEffect(() => {
    const current = menu.current;
    if (!current) return;
    const section = current.getState().section;
    if (active === null) {
      if (section >= 0) current.back();
    } else if (section !== active) {
      current.open();
      current.select(active);
    }
  }, [active]);

  // The old stage leaves with its band, the new band starts empty, then its text pops in.
  useEffect(() => {
    if (shownRef.current === active) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (shownRef.current !== null) setLeaving(shownRef.current);
    shownRef.current = null;
    setShown(null);
    const exit = window.setTimeout(() => setLeaving(null), still ? 0 : 280);
    const enter = active === null ? null : window.setTimeout(() => {
      shownRef.current = active;
      setShown(active);
    }, still ? 0 : 500);
    return () => {
      window.clearTimeout(exit);
      if (enter !== null) window.clearTimeout(enter);
    };
  }, [active]);

  useImperativeHandle(ref, () => ({
    openStage(index) {
      const current = menu.current;
      if (!current) return;
      current.open();
      current.select(index);
      setActive(index);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      container.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    },
  }), []);

  const showMenu = () => {
    const current = menu.current;
    if (!current) return;
    current.open();
    // The menu grows to the full section height, so bring its top under the header.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    requestAnimationFrame(() => current.root.querySelector<HTMLButtonElement>(".bm-band:not([hidden])")?.focus({ preventScroll: true }));
  };

  const stage = shown === null ? null : STAGES[shown];
  const leavingStage = leaving === null ? null : STAGES[leaving];

  return (
    <div ref={container} className="workflow-menu relative isolate h-[520px] scroll-mt-20 overflow-hidden rounded-xl border bg-background/40 md:h-[600px]">
      <div ref={host} className="h-full w-full" />
      {leavingStage && (
        <div
          key={`out-${leavingStage.id}`}
          className="stage-out pointer-events-none absolute inset-x-0 bottom-0 top-[80px] z-20 overflow-hidden p-5 sm:p-8 md:p-10"
          style={{ color: bandInk(COLOURS["color" + leavingStage.id]), "--s": (leavingStage.id - 1) % 2 ? 1 : -1 } as CSSProperties}
        >
          <StageContent stage={leavingStage} onGo={setActive} />
        </div>
      )}
      {stage && (
        <div
          key={`in-${stage.id}`}
          className="stage-in absolute inset-x-0 bottom-0 top-[80px] z-10 overflow-y-auto p-5 sm:p-8 md:p-10"
          style={{ color: bandInk(COLOURS["color" + stage.id]) } as CSSProperties}
        >
          <StageContent stage={stage} onGo={setActive} />
        </div>
      )}
      <div className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-300 ${open ? "invisible opacity-0" : "opacity-100"}`}>
        <button
          ref={openButton}
          type="button"
          onClick={showMenu}
          aria-expanded={open}
          aria-controls={controls}
          className="pointer-events-auto rounded-full border border-primary/50 bg-primary/10 px-7 py-3 font-mono text-sm tracking-[0.14em] text-primary transition hover:bg-primary/20 hover:glow-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          View workflow
        </button>
      </div>
    </div>
  );
});
