import { useEffect, useRef, type MutableRefObject } from "react";
import { mountGlassPress } from "@/tweakit/glass-press/src/glass-press";
import options from "@/tweakit/glass-press/glass-press.options";
import "@/tweakit/glass-press/src/styles.css";

type Props = {
  onPress: () => void;
  expanded: boolean;
  controls?: string;
  buttonRef?: MutableRefObject<HTMLButtonElement | null>;
};

export function WorkflowGlassButton({ onPress, expanded, controls, buttonRef }: Props) {
  const wrapper = useRef<HTMLSpanElement>(null);
  const measure = useRef<HTMLButtonElement>(null);
  const host = useRef<HTMLSpanElement>(null);
  const controller = useRef<ReturnType<typeof mountGlassPress> | null>(null);
  const onPressRef = useRef(onPress);
  onPressRef.current = onPress;

  useEffect(() => {
    const reference = measure.current;
    const shell = wrapper.current;
    const mount = host.current;
    if (!reference || !shell || !mount) return;

    let active = true;
    const resize = () => {
      if (!active) return;
      const rect = reference.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      shell.style.width = `${width}px`;
      shell.style.height = `${height}px`;
      mount.style.width = `${width + 16}px`;
      mount.style.height = `${height + 12}px`;
      const settings = { ...options, label: "VIEW WORKFLOW", width, height, fontSize: 14 };
      if (!controller.current) {
        controller.current = mountGlassPress(mount, {
          ...settings,
          onPress: () => onPressRef.current(),
        });
        if (buttonRef) buttonRef.current = controller.current.button;
      } else {
        controller.current.update(settings);
      }
    };

    const ready = document.fonts?.ready ?? Promise.resolve();
    void ready.then(() => {
      if (!active) return;
      resize();
      if (typeof ResizeObserver !== "undefined") {
        const observer = new ResizeObserver(resize);
        observer.observe(reference);
        cleanupObserver = () => observer.disconnect();
      }
    });

    let cleanupObserver = () => {};
    return () => {
      active = false;
      cleanupObserver();
      controller.current?.destroy();
      controller.current = null;
      if (buttonRef) buttonRef.current = null;
    };
  }, [buttonRef]);

  useEffect(() => {
    const button = controller.current?.button;
    if (!button) return;
    button.setAttribute("aria-label", "View workflow");
    button.setAttribute("aria-expanded", String(expanded));
    if (controls) button.setAttribute("aria-controls", controls);
    else button.removeAttribute("aria-controls");
  }, [expanded, controls]);

  return (
    <span ref={wrapper} className="workflow-glass-button">
      <button
        ref={measure}
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        className="workflow-glass-button__measure rounded-full border border-primary/50 bg-primary/10 px-7 py-3 font-mono text-sm tracking-[0.14em]"
      >
        View workflow
      </button>
      <span ref={host} className="workflow-glass-button__mount" />
    </span>
  );
}
