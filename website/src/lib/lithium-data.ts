// Single source of truth for site content. Update statuses / benchmarks here only.
export type StageStatus = "not-started" | "in-progress" | "completed" | "needs-testing";

export interface Stage {
  id: number;
  title: string;
  summary: string;
  objectives: string[];
  output: string;
  status: StageStatus;
}

export const STAGES: Stage[] = [
  { id: 1, title: "Research & Benchmarking", summary: "Understand the original application's performance.", objectives: ["Measure cold and warm start", "Profile RAM, CPU and GPU at idle and under load", "Record reproducible baseline conditions"], output: "A reproducible baseline benchmark report.", status: "not-started" },
  { id: 2, title: "Codebase Investigation", summary: "Understand its implementation, architecture, dependencies and user complaints.", objectives: ["Map architecture and modules", "Inventory dependencies", "Catalogue real user complaints"], output: "An architecture map and dependency inventory.", status: "not-started" },
  { id: 3, title: "Performance Analysis", summary: "Identify exactly where and why performance is lost.", objectives: ["Trace startup critical path", "Locate hot paths and redundant work", "Rank bottlenecks by impact"], output: "A ranked list of bottlenecks with root causes.", status: "not-started" },
  { id: 4, title: "Original Application Optimisation", summary: "Improve the original application without changing its language, architecture, UI or functionality.", objectives: ["Fix bottlenecks in place", "Keep behaviour identical", "Re-benchmark against baseline"], output: "An optimised build of the original, functionally identical.", status: "not-started" },
  { id: 5, title: "Language Recreation", summary: "Recreate the optimised application in a more suitable programming language without architectural changes.", objectives: ["Port module by module", "Preserve the architecture 1:1", "Verify parity continuously"], output: "A port in a better-suited language with full parity.", status: "not-started" },
  { id: 6, title: "Complete Redesign", summary: "Redesign the architecture and implementation while preserving all functionality.", objectives: ["Rethink data flow and threading", "Remove structural waste", "Keep every capability"], output: "A redesigned architecture with no lost features.", status: "not-started" },
  { id: 7, title: "Feature Expansion", summary: "Introduce genuinely useful improvements and new capabilities.", objectives: ["Add features users actually ask for", "Never regress performance", "Keep extras optional"], output: "New capabilities within the performance budget.", status: "not-started" },
  { id: 8, title: "Testing", summary: "Verify performance, functionality, stability and compatibility.", objectives: ["Functional and regression suites", "Performance budgets enforced", "Hardware / OS compatibility matrix"], output: "A verified, release-ready build.", status: "not-started" },
  { id: 9, title: "Rebranding", summary: "Give the finished application its own identity.", objectives: ["Name and visual identity", "Documentation", "Public release"], output: "A finished application with its own identity.", status: "not-started" },
];

export const STATUS_LABEL: Record<StageStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  completed: "Completed",
  "needs-testing": "Needs testing",
};

// ILLUSTRATIVE PLACEHOLDERS — not measurements. Replace with real data and set measured: true.
export interface Metric { key: string; label: string; unit: string; original: number; optimised: number; lowerIsBetter: boolean }
export const BENCHMARKS = {
  measured: false,
  app: "Windows 11 Media Player",
  metrics: [
    { key: "cold", label: "Cold startup", unit: "ms", original: 100, optimised: 20, lowerIsBetter: true },
    { key: "ram", label: "RAM consumption", unit: "MB", original: 100, optimised: 45, lowerIsBetter: true },
    { key: "cpu", label: "CPU utilisation", unit: "%", original: 100, optimised: 50, lowerIsBetter: true },
    { key: "gpu", label: "GPU utilisation", unit: "%", original: 100, optimised: 60, lowerIsBetter: true },
    { key: "load", label: "Loading times", unit: "ms", original: 100, optimised: 40, lowerIsBetter: true },
    { key: "file", label: "File operation speed", unit: "ops/s", original: 100, optimised: 180, lowerIsBetter: false },
    { key: "bg", label: "Background consumption", unit: "MB", original: 100, optimised: 10, lowerIsBetter: true },
  ] satisfies Metric[],
};

export const ENGINE_PARTS = [
  { id: "ui", name: "UI Components", color: "cyan", pos: [0, 2.2, 0], role: "Everything the user touches. Must render instantly and never block on work below it." },
  { id: "core", name: "Core Logic", color: "violet", pos: [0, 0, 0], role: "The application's brain: state, commands and orchestration between every subsystem." },
  { id: "files", name: "File Operations", color: "cyan", pos: [-2.6, -0.4, 0.6], role: "Reading libraries, metadata and media. Batched, async and cache-aware." },
  { id: "data", name: "Data Processing", color: "cyan", pos: [2.6, -0.4, 0.6], role: "Decoding, indexing and transforming data with minimal copies." },
  { id: "bg", name: "Background Services", color: "violet", pos: [-1.6, -2.2, -0.8], role: "Optional, user-controlled and idle-cheap. Never required for the app to work." },
  { id: "sys", name: "System Integrations", color: "violet", pos: [1.6, -2.2, -0.8], role: "Media keys, shell, notifications and codecs — integrated, not bolted on." },
  { id: "deps", name: "Dependencies", color: "grey", pos: [0, -3.4, 0.4], role: "Every dependency must earn its weight. Audited, minimised, never bloated." },
] as const;
export const ENGINE_LINKS: [string, string][] = [["ui","core"],["core","files"],["core","data"],["core","bg"],["core","sys"],["files","data"],["bg","deps"],["sys","deps"],["data","deps"]];

export const MEDIA_GOALS = [
  { label: "Faster startup", state: "planned" },
  { label: "Smooth playback", state: "planned" },
  { label: "Responsive controls", state: "planned" },
  { label: "Efficient resource usage", state: "planned" },
  { label: "Improved functionality", state: "planned" },
  { label: "A redesigned experience", state: "planned" },
] as const;

export const REPO = "https://github.com/s4fire/lithium-project";