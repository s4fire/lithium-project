import { useEffect, useRef } from "react";
import { mountGlassMenu } from "@/tweakit/glass-menu/src/glass-menu";
import options from "@/tweakit/glass-menu/glass-menu.options.js";
import "@/tweakit/glass-menu/src/styles.css";

export function AppsGlassMenu() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const controller = mountGlassMenu(node, {
      ...options,
      onSelect: (value: string) => {
        if (value !== "Media player") return;
        const target = document.getElementById("media");
        if (!target) return;
        const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "instant" : "smooth" });
      },
    });
    return () => controller.destroy();
  }, []);

  return (
    <div className="apps-glass-menu-anchor">
      <div ref={host} className="apps-glass-menu-host" />
    </div>
  );
}
