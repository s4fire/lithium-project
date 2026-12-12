import { useEffect, useRef } from "react";
import { REPO } from "@/lib/lithium-data";
import { mountGlassPress } from "@/tweakit/glass-press/src/glass-press";
import options from "@/tweakit/glass-press/glass-press.options";
import "@/tweakit/glass-press/src/styles.css";

export function GitHubGlassButton() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const controller = mountGlassPress(element, {
      ...options,
      onPress: () => window.open(REPO, "_blank", "noopener,noreferrer"),
    });

    return () => controller.destroy();
  }, []);

  return (
    <div className="github-glass-button" aria-label="Open the Lithium Project GitHub repository">
      <div ref={host} className="github-glass-button__mount" />
    </div>
  );
}
