import { useEffect, useRef } from "react";
import { mountGlassMenu } from "@/tweakit/glass-menu/src/glass-menu";
import options from "@/tweakit/glass-menu/glass-menu.options.js";
import "@/tweakit/glass-menu/src/styles.css";

export function AppsGlassMenu() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const controller = mountGlassMenu(node, options);
    return () => controller.destroy();
  }, []);

  return (
    <div className="apps-glass-menu-anchor">
      <div ref={host} className="apps-glass-menu-host" />
    </div>
  );
}
