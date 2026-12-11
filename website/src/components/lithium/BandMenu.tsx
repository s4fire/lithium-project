import { useEffect, useRef, useState } from "react";
import { mountBandMenu } from "@/tweakit/band-menu/src/band-menu";
import options from "@/tweakit/band-menu/band-menu.options.js";
import "@/tweakit/band-menu/src/styles.css";

type Props = {
  /** Called with the band index (0–8) when a stage is picked. */
  onSelect: (index: number) => void;
};

/**
 * Nine-stage workflow menu, inline in the Workflow section.
 * It is not fixed: the page scrolls to it. The "View workflow" button opens the
 * nine bands, and a band pick reports its index to the page.
 */
export function WorkflowMenu({ onSelect }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const menu = useRef<ReturnType<typeof mountBandMenu> | null>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [controls, setControls] = useState<string>();
  const choose = useRef(onSelect);
  choose.current = onSelect;
  const wasOpen = useRef(false);

  // React commits after the asset closes, so return focus once the opener is visible again.
  useEffect(() => {
    if (wasOpen.current && !open) openButton.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let mounted: ReturnType<typeof mountBandMenu> | null = null;
    mounted = mountBandMenu(node, {
      ...options,
      onOpenChange: ({ open: next }) => setOpen(next),
      onSelect: ({ index }) => {
        // Let the chosen band grow first, then close the menu and open the stage.
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const go = () => {
          mounted?.close();
          choose.current(index);
        };
        if (still) go();
        else window.setTimeout(go, 480);
      },
    });
    menu.current = mounted;
    setControls(mounted.root.querySelector("nav")?.id);
    return () => {
      mounted?.destroy();
      menu.current = null;
    };
  }, []);

  const show = () => {
    const current = menu.current;
    if (!current) return;
    current.open();
    // The menu grows to the full section height, so bring its top under the header.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    requestAnimationFrame(() => current.root.querySelector<HTMLButtonElement>(".bm-band:not([hidden])")?.focus({ preventScroll: true }));
  };

  return (
    <div ref={container} className="workflow-menu relative isolate h-[520px] scroll-mt-20 overflow-hidden rounded-xl border bg-background/40 md:h-[600px]">
      <div ref={host} className="h-full w-full" />
      <div className={`pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-300 ${open ? "invisible opacity-0" : "opacity-100"}`}>
        <button
          ref={openButton}
          type="button"
          onClick={show}
          aria-expanded={open}
          aria-controls={controls}
          className="pointer-events-auto rounded-full border border-primary/50 bg-primary/10 px-7 py-3 font-mono text-sm tracking-[0.14em] text-primary transition hover:bg-primary/20 hover:glow-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          View workflow
        </button>
      </div>
    </div>
  );
}
