import { i as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as REPO, i as MEDIA_GOALS, o as STAGES, r as ENGINE_PARTS, s as STATUS_LABEL, t as BENCHMARKS } from "./lithium-data-D-Aiz93u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DWjh_p6Z.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var scenes = () => import("./scenes-DM7FNUzS.mjs");
var CoreScene = (0, import_react.lazy)(() => scenes().then((m) => ({ default: m.CoreScene })));
var PhilosophyScene = (0, import_react.lazy)(() => scenes().then((m) => ({ default: m.PhilosophyScene })));
(0, import_react.lazy)(() => scenes().then((m) => ({ default: m.WorkflowScene })));
var EngineScene = (0, import_react.lazy)(() => scenes().then((m) => ({ default: m.EngineScene })));
var MediaScene = (0, import_react.lazy)(() => scenes().then((m) => ({ default: m.MediaScene })));
function hasWebGL() {
	try {
		const c = document.createElement("canvas");
		return !!(c.getContext("webgl2") || c.getContext("webgl"));
	} catch {
		return false;
	}
}
/** Mounts a 3D scene only once near the viewport; shows a static fallback without WebGL. */
function LazyScene({ children, fallback, className, eager }) {
	const ref = (0, import_react.useRef)(null);
	const [state, setState] = (0, import_react.useState)("idle");
	(0, import_react.useEffect)(() => {
		if (!hasWebGL()) {
			setState("nogl");
			return;
		}
		if (eager) {
			setState("on");
			return;
		}
		const io = new IntersectionObserver((e) => {
			if (e[0]?.isIntersecting) {
				setState("on");
				io.disconnect();
			}
		}, { rootMargin: "300px" });
		if (ref.current) io.observe(ref.current);
		return () => io.disconnect();
	}, [eager]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className,
		children: state === "on" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback,
			children
		}) : fallback
	});
}
/** Static, on-brand stand-in for the 3D scenes. */
function CrystalFallback() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full w-full items-center justify-center",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 200 200",
			className: "h-3/5 max-h-80 opacity-80",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "lg",
					x1: "0",
					x2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0",
						stopColor: "var(--primary)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "var(--accent)"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "100,10 178,55 178,145 100,190 22,145 22,55",
					fill: "none",
					stroke: "url(#lg)",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
					points: "100,45 148,72 148,128 100,155 52,128 52,72",
					fill: "none",
					stroke: "var(--accent)",
					strokeWidth: "0.8"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "100",
					cy: "100",
					r: "12",
					fill: "var(--primary)",
					opacity: "0.8"
				})
			]
		})
	});
}
var defaults$1 = Object.freeze({
	schemaVersion: 1,
	bandCount: 9,
	band1: "App & Benchmarks",
	band2: "Codebase Research",
	band3: "Performance Profiling",
	band4: "Original Optimisation",
	band5: "Language Port",
	band6: "Architecture Redesign",
	band7: "Feature Expansion",
	band8: "Testing",
	band9: "Final Rebrand",
	numbers: true,
	menuName: "Menu",
	closeName: "Close menu",
	backName: "Back to menu",
	menuWidth: 560,
	size: 125,
	radius: 28,
	color1: "#007f99",
	color2: "#2457c5",
	color3: "#6842b8",
	color4: "#2877a8",
	color5: "#4936a0",
	color6: "#007f70",
	color7: "#176ead",
	color8: "#3c4fb5",
	color9: "#8a3f9e",
	buttonColor: "#ffffff",
	direction: "alternate",
	speed: 100,
	bounce: 120,
	stagger: 75
});
var range$1 = (key, label, min, max, step, unit) => ({
	key,
	label,
	type: "range",
	min,
	max,
	step,
	unit,
	numberInput: true,
	...unit === "px" ? { editorCategory: "layout" } : {}
});
var groups$1 = [
	{
		id: "content",
		title: "Content",
		level: "simple",
		fields: [
			range$1("bandCount", "Number of bands", 2, 9, 1, ""),
			{
				key: "band1",
				label: "Band 1",
				type: "text",
				maxLength: 26
			},
			{
				key: "band2",
				label: "Band 2",
				type: "text",
				maxLength: 26
			},
			{
				key: "band3",
				label: "Band 3",
				type: "text",
				maxLength: 26
			},
			{
				key: "band4",
				label: "Band 4",
				type: "text",
				maxLength: 26
			},
			{
				key: "band5",
				label: "Band 5",
				type: "text",
				maxLength: 26
			},
			{
				key: "band6",
				label: "Band 6",
				type: "text",
				maxLength: 26
			},
			{
				key: "band7",
				label: "Band 7",
				type: "text",
				maxLength: 26
			},
			{
				key: "band8",
				label: "Band 8",
				type: "text",
				maxLength: 26
			},
			{
				key: "band9",
				label: "Band 9",
				type: "text",
				maxLength: 26
			},
			{
				key: "numbers",
				label: "Show numbers",
				type: "toggle"
			},
			{
				key: "menuName",
				label: "Menu button name",
				type: "text",
				maxLength: 24
			},
			{
				key: "closeName",
				label: "Close button name",
				type: "text",
				maxLength: 24
			},
			{
				key: "backName",
				label: "Back button name",
				type: "text",
				maxLength: 24
			}
		]
	},
	{
		id: "shape",
		title: "Shape",
		level: "simple",
		fields: [
			range$1("menuWidth", "Menu width", 280, 1200, 1, "px"),
			range$1("size", "Size", 60, 200, 1, "%"),
			range$1("radius", "Corner radius", 0, 60, 1, "px")
		]
	},
	{
		id: "colors",
		title: "Colours",
		level: "simple",
		fields: [
			{
				key: "color1",
				label: "Band 1 colour",
				type: "color"
			},
			{
				key: "color2",
				label: "Band 2 colour",
				type: "color"
			},
			{
				key: "color3",
				label: "Band 3 colour",
				type: "color"
			},
			{
				key: "color4",
				label: "Band 4 colour",
				type: "color"
			},
			{
				key: "color5",
				label: "Band 5 colour",
				type: "color"
			},
			{
				key: "color6",
				label: "Band 6 colour",
				type: "color"
			},
			{
				key: "color7",
				label: "Band 7 colour",
				type: "color"
			},
			{
				key: "color8",
				label: "Band 8 colour",
				type: "color"
			},
			{
				key: "color9",
				label: "Band 9 colour",
				type: "color"
			},
			{
				key: "buttonColor",
				label: "Button colour",
				type: "color"
			}
		]
	},
	{
		id: "motion",
		title: "Motion",
		level: "simple",
		fields: [
			{
				key: "direction",
				label: "Slide in from",
				type: "select",
				options: [
					{
						value: "alternate",
						label: "Alternating sides"
					},
					{
						value: "left",
						label: "Left"
					},
					{
						value: "right",
						label: "Right"
					}
				]
			},
			range$1("speed", "Speed", 40, 200, 1, "%"),
			range$1("bounce", "Bounce", 0, 200, 1, "%"),
			range$1("stagger", "Stagger", 0, 200, 1, "ms")
		]
	}
];
function normalize$1(input = {}) {
	const result = { ...defaults$1 };
	for (const field of groups$1.flatMap((group) => group.fields)) {
		const { key, type, min, max, step } = field;
		const value = input?.[key];
		if (type === "range" && (typeof value === "number" || typeof value === "string" && value.trim())) {
			const number = Number(value);
			if (Number.isFinite(number)) result[key] = Number((Math.round(Math.max(min, Math.min(max, number)) / step) * step).toFixed(2));
		} else if (type === "color" && typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)) result[key] = value.toLowerCase();
		else if (type === "toggle" && typeof value === "boolean") result[key] = value;
		else if (type === "select" && field.options.some((option) => option.value === value)) result[key] = value;
		else if (type === "text" && typeof value === "string") result[key] = Array.from(value.replace(/[\u0000-\u001f\u007f]/g, "").trim()).slice(0, field.maxLength).join("") || defaults$1[key];
	}
	return result;
}
var configurationContract$1 = Object.freeze({
	schemaVersion: 1,
	templateId: "band-menu",
	title: "Band Menu",
	defaults: defaults$1,
	normalize: normalize$1,
	toRuntimeOptions: normalize$1,
	groups: groups$1,
	editorGroups: groups$1,
	presetPreservedFields: [
		"band1",
		"band2",
		"band3",
		"band4",
		"band5",
		"band6",
		"band7",
		"band8",
		"band9",
		"menuName",
		"closeName",
		"backName"
	],
	actions: [],
	presets: []
});
var SVG = "http://www.w3.org/2000/svg";
var ICONS = {
	menu: "M4 7h16M4 12h16M4 17h16",
	close: "M6 6l12 12M18 6L6 18",
	back: "M15 6l-6 6 6 6",
	chevron: "M9 6l6 6-6 6"
};
var MAX_BANDS = 9;
function icon(doc, name) {
	const svg = doc.createElementNS(SVG, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("focusable", "false");
	const path = doc.createElementNS(SVG, "path");
	path.setAttribute("d", ICONS[name]);
	svg.append(path);
	return svg;
}
function lightBand(hex) {
	const [r, g, b] = hex.slice(1).match(/../g).map((byte) => {
		const c = parseInt(byte, 16) / 255;
		return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
	});
	return 1.05 / (.2126 * r + .7152 * g + .0722 * b + .05) < 3;
}
function mountBandMenu(host, options = {}) {
	const doc = host.ownerDocument, view = doc.defaultView;
	const motion = view.matchMedia("(prefers-reduced-motion: reduce)");
	const events = new AbortController();
	const signal = events.signal;
	let config = normalize$1(options);
	let onSelect = options?.onSelect, onOpenChange = options?.onOpenChange;
	let open = false, section = -1, destroyed = false;
	const button = (className, label) => {
		const node = doc.createElement("button");
		node.type = "button";
		node.className = className;
		if (label) node.setAttribute("aria-label", label);
		return node;
	};
	const root = doc.createElement("div");
	root.className = "band-menu";
	const lane = doc.createElement("div");
	lane.className = "bm-lane";
	const toggle = button("bm-round bm-toggle");
	toggle.append(icon(doc, "menu"));
	toggle.setAttribute("aria-expanded", "false");
	const nav = doc.createElement("nav");
	nav.className = "bm-nav";
	nav.id = "band-menu-" + Math.random().toString(36).slice(2, 9);
	toggle.setAttribute("aria-controls", nav.id);
	const bandNumber = (index) => String(index + 1).padStart(2, "0");
	const bands = Array.from({ length: MAX_BANDS }, (_, index) => {
		const band = button("bm-band");
		band.dataset.index = String(index);
		band.style.setProperty("--i", String(index));
		const label = doc.createElement("span");
		label.className = "bm-label";
		const number = doc.createElement("small");
		number.className = "bm-number";
		number.setAttribute("aria-hidden", "true");
		number.textContent = bandNumber(index);
		const name = doc.createElement("span");
		name.className = "bm-name";
		label.append(number, name);
		const chevron = icon(doc, "chevron");
		chevron.classList.add("bm-chevron");
		band.append(label, chevron);
		nav.append(band);
		return band;
	});
	const closeButton = button("bm-round bm-close");
	closeButton.append(icon(doc, "close"));
	const backButton = button("bm-round bm-back");
	backButton.append(icon(doc, "back"));
	const status = doc.createElement("div");
	status.className = "bm-status";
	status.setAttribute("role", "status");
	lane.append(toggle, nav, closeButton, backButton);
	root.append(lane, status);
	host.append(root);
	const count = () => config.bandCount;
	const label = (index) => config["band" + (index + 1)];
	const visibleBands = () => bands.slice(0, count());
	function render() {
		root.toggleAttribute("data-open", open);
		root.toggleAttribute("data-section", section >= 0);
		toggle.setAttribute("aria-expanded", String(open));
		toggle.inert = open;
		nav.inert = !open;
		closeButton.inert = !open || section >= 0;
		backButton.inert = section < 0;
		bands.forEach((band, index) => {
			const chosen = index === section;
			band.classList.toggle("bm-big", chosen);
			band.hidden = index >= count();
			band.inert = section >= 0;
			if (chosen) band.setAttribute("aria-current", "page");
			else band.removeAttribute("aria-current");
		});
		if (section >= 0) root.style.setProperty("--bm-back-ink", `var(--bm-ink-${section})`);
	}
	function layout() {
		const height = lane.clientHeight || host.clientHeight || 600;
		const width = lane.clientWidth || host.clientWidth || 360;
		const k = config.size / 100;
		const bandHeight = height / count();
		root.style.setProperty("--bm-bh", bandHeight.toFixed(2) + "px");
		const longest = Math.max(...visibleBands().map((_, index) => Array.from(label(index)).length), 4);
		const text = Math.max(14, Math.min(40 * k, bandHeight * .42, (width - 110 * k) / (longest * .58)));
		root.style.setProperty("--bm-text", text.toFixed(2) + "px");
		root.style.setProperty("--bm-grow", Math.min(1.3, height * .2 / text, (width - 60 * k) / (text * longest * .6)).toFixed(3));
	}
	function apply() {
		const style = root.style;
		style.setProperty("--bm-k", String(config.size / 100));
		style.setProperty("--bm-width", config.menuWidth + "px");
		style.setProperty("--bm-radius", config.radius + "px");
		style.setProperty("--bm-n", String(count()));
		style.setProperty("--bm-speed", String(config.speed / 100));
		style.setProperty("--bm-over", (1 + .15 * config.bounce / 100).toFixed(3));
		style.setProperty("--bm-grow-over", (1 + .05 * config.bounce / 100).toFixed(3));
		style.setProperty("--bm-stagger", config.stagger + "ms");
		style.setProperty("--bm-button", config.buttonColor);
		root.toggleAttribute("data-numbers", config.numbers);
		toggle.setAttribute("aria-label", config.menuName);
		closeButton.setAttribute("aria-label", config.closeName);
		backButton.setAttribute("aria-label", config.backName);
		nav.setAttribute("aria-label", config.menuName);
		bands.forEach((band, index) => {
			const colour = config["color" + (index + 1)];
			const ink = lightBand(colour) ? `color-mix(in srgb, ${colour} 10%, #000)` : "#ffffff";
			style.setProperty("--bm-ink-" + index, ink);
			band.style.setProperty("--c", colour);
			band.style.setProperty("--ink", ink);
			const side = config.direction === "left" ? -1 : config.direction === "right" ? 1 : index % 2 ? 1 : -1;
			band.style.setProperty("--s", String(side));
			band.style.setProperty("--o", String(count() - 1 - index));
			band.querySelector(".bm-name").textContent = label(index);
		});
		if (section >= count()) section = -1;
		render();
		layout();
	}
	const say = (text) => {
		status.textContent = text;
	};
	const focus = (node) => node.focus({ preventScroll: true });
	function setOpen(next, focusAfter = false) {
		if (destroyed || next === open) return;
		open = next;
		if (!open) section = -1;
		render();
		say(open ? config.menuName : "");
		if (typeof onOpenChange === "function") onOpenChange({ open });
		if (focusAfter) focus(open ? bands[0] : toggle);
	}
	function select(index, focusAfter = false) {
		if (destroyed || index < 0 || index >= count()) return;
		if (!open) {
			open = true;
			if (typeof onOpenChange === "function") onOpenChange({ open });
		}
		section = index;
		render();
		say(label(index));
		if (typeof onSelect === "function") onSelect({
			index,
			label: label(index)
		});
		if (focusAfter) focus(backButton);
	}
	function back(focusAfter = false) {
		if (destroyed || section < 0) return;
		const was = section;
		section = -1;
		render();
		say(config.menuName);
		if (focusAfter) focus(bands[was]);
	}
	toggle.addEventListener("click", () => setOpen(true, true), { signal });
	closeButton.addEventListener("click", () => setOpen(false, true), { signal });
	backButton.addEventListener("click", () => back(true), { signal });
	bands.forEach((band, index) => band.addEventListener("click", () => {
		if (open && section < 0) select(index, true);
	}, { signal }));
	root.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && open) {
			event.preventDefault();
			if (section >= 0) back(true);
			else setOpen(false, true);
			return;
		}
		const list = visibleBands();
		const at = list.indexOf(doc.activeElement);
		if (at < 0 || section >= 0) return;
		const next = {
			ArrowDown: (at + 1) % list.length,
			ArrowUp: (at + list.length - 1) % list.length,
			Home: 0,
			End: list.length - 1
		}[event.key];
		if (next !== void 0) {
			event.preventDefault();
			focus(list[next]);
		}
	}, { signal });
	const syncMotion = () => root.toggleAttribute("data-still", motion.matches);
	motion.addEventListener("change", syncMotion, { signal });
	syncMotion();
	const resize = typeof view.ResizeObserver === "function" ? new view.ResizeObserver(() => {
		if (!destroyed) layout();
	}) : null;
	resize?.observe(lane);
	apply();
	function getState() {
		return {
			configuration: { ...config },
			open,
			section,
			label: section >= 0 ? label(section) : "",
			count: count(),
			bandNumbers: bands.map((_, index) => bandNumber(index)),
			destroyed
		};
	}
	return {
		root,
		ready: Promise.resolve(),
		update(next = {}) {
			if (destroyed) return;
			config = normalize$1({
				...config,
				...next
			});
			if (next && Object.hasOwn(next, "onSelect")) onSelect = next.onSelect;
			if (next && Object.hasOwn(next, "onOpenChange")) onOpenChange = next.onOpenChange;
			apply();
		},
		open: () => setOpen(true),
		close: () => setOpen(false),
		select: (index) => select(Number(index)),
		back: () => back(),
		reset() {
			if (destroyed) return;
			open = false;
			section = -1;
			say("");
			render();
		},
		getState,
		destroy() {
			if (destroyed) return;
			destroyed = true;
			events.abort();
			resize?.disconnect();
			root.remove();
		}
	};
}
var saved$1 = {
	"mediaProvenance": [],
	"assetId": "band-menu",
	"assetVersion": "0.1.0-prototype.1",
	"configurationSchemaVersion": 1,
	"values": {
		"schemaVersion": 1,
		"bandCount": 9,
		"band1": "App & Benchmarks",
		"band2": "Codebase Research",
		"band3": "Performance Profiling",
		"band4": "Original Optimisation",
		"band5": "Language Port",
		"band6": "Architecture Redesign",
		"band7": "Feature Expansion",
		"band8": "Testing",
		"band9": "Final Rebrand",
		"numbers": true,
		"menuName": "Menu",
		"closeName": "Close menu",
		"backName": "Back to menu",
		"menuWidth": 560,
		"size": 125,
		"radius": 28,
		"color1": "#0b0f14",
		"color2": "#111722",
		"color3": "#192331",
		"color4": "#00d9ff",
		"color5": "#65e7ff",
		"color6": "#8055f6",
		"color7": "#a78bfa",
		"color8": "#f4f7fb",
		"color9": "#a6b2c2",
		"buttonColor": "#ffffff",
		"direction": "alternate",
		"speed": 100,
		"bounce": 120,
		"stagger": 75
	}
};
if (saved$1.assetId !== configurationContract$1.templateId || saved$1.configurationSchemaVersion !== configurationContract$1.schemaVersion) throw new Error("Settings do not match this asset configuration contract.");
var values$1 = configurationContract$1.normalize(saved$1.values);
if (JSON.stringify(values$1) !== JSON.stringify(saved$1.values)) throw new Error("Settings are invalid for this package. Export them again.");
var band_menu_options_default = configurationContract$1.toRuntimeOptions(values$1);
function bandInk(hex) {
	const match = /^#([0-9a-f]{6})$/i.exec(hex ?? "");
	if (!match) return "#ffffff";
	const [r, g, b] = [
		0,
		2,
		4
	].map((i) => {
		const c = parseInt(match[1].slice(i, i + 2), 16) / 255;
		return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
	});
	return 1.05 / (.2126 * r + .7152 * g + .0722 * b + .05) < 3 ? `color-mix(in srgb, ${hex} 10%, #000)` : "#ffffff";
}
function StageContent({ stage, onGo }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid min-h-full max-w-5xl content-center gap-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-mono text-[11px] uppercase tracking-[0.2em] opacity-70",
				children: [
					"Stage ",
					stage.id,
					" / 9"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 font-display text-2xl font-semibold leading-tight md:text-4xl",
				children: stage.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-lg text-sm leading-relaxed opacity-85 md:text-base",
				children: stage.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 h-1 w-full max-w-sm overflow-hidden rounded-full",
				style: { backgroundColor: "color-mix(in srgb, currentColor 25%, transparent)" },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stage-bar h-full rounded-full bg-current",
					style: { width: `${stage.id / 9 * 100}%` }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 font-mono text-[11px] opacity-70",
				children: [
					"Position in workflow: ",
					stage.id,
					" of 9"
				]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.2em] opacity-70",
					children: "Objectives"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: stage.objectives.map((objective) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-px w-3 shrink-0 bg-current" }), objective]
					}, objective))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[11px] uppercase tracking-[0.2em] opacity-70",
					children: "Expected output"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm",
					children: stage.output
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onGo(Math.max(0, stage.id - 2)),
						disabled: stage.id === 1,
						className: "rounded-full px-4 py-2 font-mono text-xs transition disabled:opacity-30",
						style: { border: "1px solid color-mix(in srgb, currentColor 45%, transparent)" },
						children: "← Prev"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onGo(Math.min(8, stage.id)),
						disabled: stage.id === 9,
						className: "rounded-full px-4 py-2 font-mono text-xs transition disabled:opacity-30",
						style: { border: "1px solid color-mix(in srgb, currentColor 45%, transparent)" },
						children: "Next →"
					})]
				})
			]
		})]
	});
}
var COLOURS = band_menu_options_default;
/**
* Nine-stage workflow menu, inline in the Workflow section.
* It is not fixed: the page scrolls to it. The "View workflow" button opens the
* nine bands, and a chosen band grows and shows that stage inside the menu.
*/
var WorkflowMenu = (0, import_react.forwardRef)(function WorkflowMenu({ onStageChange }, ref) {
	const container = (0, import_react.useRef)(null);
	const host = (0, import_react.useRef)(null);
	const menu = (0, import_react.useRef)(null);
	const openButton = (0, import_react.useRef)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)(null);
	const [shown, setShown] = (0, import_react.useState)(null);
	const [leaving, setLeaving] = (0, import_react.useState)(null);
	const shownRef = (0, import_react.useRef)(null);
	const [controls, setControls] = (0, import_react.useState)();
	const notify = (0, import_react.useRef)(onStageChange);
	notify.current = onStageChange;
	const wasOpen = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (wasOpen.current && !open) openButton.current?.focus({ preventScroll: true });
		wasOpen.current = open;
	}, [open]);
	(0, import_react.useEffect)(() => {
		const node = host.current;
		if (!node) return;
		const show = (index) => {
			setActive(index);
			notify.current?.(index);
		};
		const mounted = mountBandMenu(node, {
			...band_menu_options_default,
			onOpenChange: ({ open: next }) => setOpen(next),
			onSelect: ({ index }) => show(index)
		});
		menu.current = mounted;
		setControls(mounted.root.querySelector("nav")?.id);
		const onClick = (event) => {
			if (event.target?.closest(".bm-back")) show(null);
		};
		const onKey = (event) => {
			if (event.key === "Escape" && mounted.getState().section >= 0) show(null);
		};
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
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useImperativeHandle)(ref, () => ({ openStage(index) {
		const current = menu.current;
		if (!current) return;
		current.open();
		current.select(index);
		setActive(index);
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		container.current?.scrollIntoView({
			behavior: still ? "auto" : "smooth",
			block: "start"
		});
	} }), []);
	const showMenu = () => {
		const current = menu.current;
		if (!current) return;
		current.open();
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		container.current?.scrollIntoView({
			behavior: still ? "auto" : "smooth",
			block: "start"
		});
		requestAnimationFrame(() => current.root.querySelector(".bm-band:not([hidden])")?.focus({ preventScroll: true }));
	};
	const stage = shown === null ? null : STAGES[shown];
	const leavingStage = leaving === null ? null : STAGES[leaving];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: container,
		className: "workflow-menu relative isolate h-[520px] scroll-mt-20 overflow-hidden rounded-xl border bg-background/40 md:h-[600px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: host,
				className: "h-full w-full"
			}),
			leavingStage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "stage-out pointer-events-none absolute inset-x-0 bottom-0 top-[80px] z-20 overflow-hidden p-5 sm:p-8 md:p-10",
				style: {
					color: bandInk(COLOURS["color" + leavingStage.id]),
					"--s": (leavingStage.id - 1) % 2 ? 1 : -1
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageContent, {
					stage: leavingStage,
					onGo: setActive
				})
			}, `out-${leavingStage.id}`),
			stage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "stage-in absolute inset-x-0 bottom-0 top-[80px] z-10 overflow-y-auto p-5 sm:p-8 md:p-10",
				style: { color: bandInk(COLOURS["color" + stage.id]) },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageContent, {
					stage,
					onGo: setActive
				})
			}, `in-${stage.id}`),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `pointer-events-none absolute inset-0 grid place-items-center transition-opacity duration-300 ${open ? "invisible opacity-0" : "opacity-100"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					ref: openButton,
					type: "button",
					onClick: showMenu,
					"aria-expanded": open,
					"aria-controls": controls,
					className: "pointer-events-auto rounded-full border border-primary/50 bg-primary/10 px-7 py-3 font-mono text-sm tracking-[0.14em] text-primary transition hover:bg-primary/20 hover:glow-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
					children: "View workflow"
				})
			})
		]
	});
});
function GlassTabs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-[clamp(26px,6vw,28px)] w-full items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "glass-tabs-host h-[clamp(55px,12vw,60px)] w-full max-w-[380px]" })
	});
}
var defaults = Object.freeze({
	schemaVersion: 1,
	tabCount: 4,
	tab1: "Day",
	tab2: "Week",
	tab3: "Month",
	tab4: "Year",
	tab5: "Quarter",
	tab6: "All time",
	tabWidth: 136,
	height: 82,
	fontSize: 26,
	thickness: 100,
	refraction: 100,
	magnify: 125,
	labelColor: "#ffffff",
	speed: 100,
	stretch: 100
});
var range = (key, label, min, max, step, unit) => ({
	key,
	label,
	type: "range",
	min,
	max,
	step,
	unit,
	numberInput: true,
	...unit === "px" ? { editorCategory: "layout" } : {}
});
var groups = [
	{
		id: "tabs",
		title: "Tabs",
		level: "simple",
		fields: [
			range("tabCount", "Number of tabs", 2, 6, 1, ""),
			{
				key: "tab1",
				label: "Tab 1",
				type: "text",
				maxLength: 16
			},
			{
				key: "tab2",
				label: "Tab 2",
				type: "text",
				maxLength: 16
			},
			{
				key: "tab3",
				label: "Tab 3",
				type: "text",
				maxLength: 16
			},
			{
				key: "tab4",
				label: "Tab 4",
				type: "text",
				maxLength: 16
			},
			{
				key: "tab5",
				label: "Tab 5",
				type: "text",
				maxLength: 16
			},
			{
				key: "tab6",
				label: "Tab 6",
				type: "text",
				maxLength: 16
			}
		]
	},
	{
		id: "shape",
		title: "Shape",
		level: "simple",
		fields: [
			range("tabWidth", "Tab width", 30, 220, 1, "px"),
			range("height", "Bar height", 16, 120, 1, "px"),
			range("fontSize", "Text size", 6, 44, 1, "px")
		]
	},
	{
		id: "glass",
		title: "Glass",
		level: "simple",
		fields: [
			range("thickness", "Glass thickness", 30, 200, 1, "%"),
			range("refraction", "Refraction strength", 0, 200, 1, "%"),
			range("magnify", "Magnification", 100, 170, 1, "%")
		]
	},
	{
		id: "colors",
		title: "Colours",
		level: "simple",
		fields: [{
			key: "labelColor",
			label: "Label colour",
			type: "color"
		}]
	},
	{
		id: "motion",
		title: "Motion",
		level: "simple",
		fields: [range("speed", "Travel speed", 40, 200, 1, "%"), range("stretch", "Stretch", 0, 200, 1, "%")]
	}
];
function normalize(input = {}) {
	const result = { ...defaults };
	for (const field of groups.flatMap((group) => group.fields)) {
		const { key, type, min, max, step } = field;
		const value = input?.[key];
		if (type === "range" && (typeof value === "number" || typeof value === "string" && value.trim())) {
			const number = Number(value);
			if (Number.isFinite(number)) result[key] = Number((Math.round(Math.max(min, Math.min(max, number)) / step) * step).toFixed(2));
		} else if (type === "color" && typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)) result[key] = value.toLowerCase();
		else if (type === "text" && typeof value === "string") result[key] = Array.from(value.replace(/[\u0000-\u001f\u007f]/g, "").trim()).slice(0, field.maxLength).join("") || defaults[key];
	}
	return result;
}
var configurationContract = Object.freeze({
	schemaVersion: 1,
	templateId: "glass-tabs",
	title: "Glass Tabs",
	defaults,
	normalize,
	toRuntimeOptions: normalize,
	groups,
	editorGroups: groups,
	presetPreservedFields: [
		"tab1",
		"tab2",
		"tab3",
		"tab4",
		"tab5",
		"tab6"
	],
	actions: [],
	presets: []
});
var SVG_NS = "http://www.w3.org/2000/svg";
var glassCount = 0;
var bendsBackdrop = () => Boolean(globalThis.navigator?.userAgentData?.brands?.some((brand) => /Chromium/.test(brand.brand)));
function createGlass(root, prefix) {
	const doc = root.ownerDocument;
	const defs = doc.createElementNS(SVG_NS, "svg");
	defs.setAttribute("aria-hidden", "true");
	defs.setAttribute("focusable", "false");
	defs.setAttribute("width", "0");
	defs.setAttribute("height", "0");
	defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
	root.append(defs);
	const refracts = bendsBackdrop();
	const made = /* @__PURE__ */ new Map();
	const node = (name, attributes) => {
		const element = doc.createElementNS(SVG_NS, name);
		for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
		return element;
	};
	function filterFor(width, height, { radius, bezel = 14, scale = 38, mag = 1.1 } = {}) {
		const w = Math.max(2, Math.round(width));
		const h = Math.max(2, Math.round(height));
		const r = Math.min(radius ?? h / 2, h / 2, w / 2);
		const key = [
			w,
			h,
			r,
			bezel,
			scale,
			mag
		].map((value) => Number(value).toFixed(2)).join(":");
		if (made.has(key)) return made.get(key);
		const canvas = doc.createElement("canvas");
		canvas.width = w;
		canvas.height = h;
		const context = canvas.getContext("2d");
		if (!context) return "blur(1.5px) saturate(1.4)";
		const image = context.createImageData(w, h);
		const data = image.data;
		const distance = (x, y) => {
			const qx = Math.abs(x - w / 2) - (w / 2 - r);
			const qy = Math.abs(y - h / 2) - (h / 2 - r);
			return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
		};
		const pull = (1 - 1 / mag) * 1.6;
		for (let y = 0; y < h; y += 1) for (let x = 0; x < w; x += 1) {
			const depth = -distance(x + .5, y + .5);
			const offset = (y * w + x) * 4;
			let nx = 0;
			let ny = 0;
			if (depth > 0 && depth < bezel) {
				const gx = distance(x + 1.5, y + .5) - distance(x - .5, y + .5);
				const gy = distance(x + .5, y + 1.5) - distance(x + .5, y - .5);
				const length = Math.hypot(gx, gy) || 1;
				const t = 1 - depth / bezel;
				const rim = t * t * (3 - 2 * t);
				nx = gx / length * rim;
				ny = gy / length * rim;
			}
			const cx = (x - w / 2) / Math.max(w / 2, 1);
			const cy = (y - h / 2) / Math.max(h / 2, 1);
			const inner = depth > 0 ? pull : 0;
			data[offset] = 128 + Math.max(-127, Math.min(127, (nx - cx * inner * Math.min(1, h / w * 2)) * 127));
			data[offset + 1] = 128 + Math.max(-127, Math.min(127, (ny - cy * inner) * 127));
			data[offset + 2] = 128;
			data[offset + 3] = 255;
		}
		context.putImageData(image, 0, 0);
		glassCount += 1;
		const id = `${prefix}-glass-${glassCount}-${Math.random().toString(36).slice(2, 8)}`;
		const filter = node("filter", {
			id,
			x: 0,
			y: 0,
			width: w,
			height: h,
			filterUnits: "userSpaceOnUse",
			"color-interpolation-filters": "sRGB"
		});
		filter.append(node("feImage", {
			href: canvas.toDataURL(),
			x: 0,
			y: 0,
			width: w,
			height: h,
			preserveAspectRatio: "none",
			result: "map"
		}), node("feDisplacementMap", {
			in: "SourceGraphic",
			in2: "map",
			scale,
			xChannelSelector: "R",
			yChannelSelector: "G",
			result: "near"
		}), node("feDisplacementMap", {
			in: "SourceGraphic",
			in2: "map",
			scale: scale * 1.25,
			xChannelSelector: "R",
			yChannelSelector: "G",
			result: "far"
		}), node("feColorMatrix", {
			in: "near",
			type: "matrix",
			values: "0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0",
			result: "greenBlue"
		}), node("feColorMatrix", {
			in: "far",
			type: "matrix",
			values: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
			result: "red"
		}), node("feBlend", {
			in: "greenBlue",
			in2: "red",
			mode: "screen"
		}));
		defs.append(filter);
		const value = `url(#${id}) saturate(1.35) brightness(1.06)`;
		made.set(key, value);
		return value;
	}
	return {
		refracts,
		apply(element, width, height, settings) {
			const value = refracts ? filterFor(width, height, settings) : "blur(1.5px) saturate(1.4)";
			element.style.backdropFilter = value;
			element.style.webkitBackdropFilter = value;
		},
		clear() {
			made.clear();
			defs.replaceChildren();
		},
		destroy() {
			made.clear();
			defs.remove();
		}
	};
}
function fitScene(root, frame, scene) {
	let scale = 1;
	const measure = () => {
		const width = scene.offsetWidth;
		const height = scene.offsetHeight;
		if (!width || !height) return scale;
		scale = 1;
		if (root.clientWidth > 0) scale = Math.min(scale, root.clientWidth / width);
		if (root.clientHeight > 0) scale = Math.min(scale, root.clientHeight / height);
		scale = Math.max(.2, scale);
		frame.style.width = (width * scale).toFixed(2) + "px";
		frame.style.height = (height * scale).toFixed(2) + "px";
		scene.style.transform = `scale(${scale.toFixed(4)})`;
		return scale;
	};
	const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
	observer?.observe(root);
	observer?.observe(scene);
	return {
		measure,
		get scale() {
			return scale;
		},
		disconnect() {
			observer?.disconnect();
		}
	};
}
function mountGlassTabs(host, options = {}) {
	if (!host || host.nodeType !== 1) throw new TypeError("Glass Tabs requires a host element.");
	const doc = host.ownerDocument;
	const view = doc.defaultView ?? globalThis;
	const root = doc.createElement("div");
	root.className = "glass-tabs";
	root.innerHTML = `<div class="gtb-frame"><div class="gtb-scene">
    <div class="gtb-row" role="tablist" aria-orientation="horizontal"></div>
    <span class="gtb-lens" aria-hidden="true"></span>
  </div></div><span class="gtb-live" role="status" aria-atomic="true"></span>`;
	const frame = root.querySelector(".gtb-frame");
	const scene = root.querySelector(".gtb-scene");
	const row = root.querySelector(".gtb-row");
	const lens = root.querySelector(".gtb-lens");
	const live = root.querySelector("[role=status]");
	const glass = createGlass(root, "gtb");
	const fit = fitScene(root, frame, scene);
	const reduced = view.matchMedia?.("(prefers-reduced-motion: reduce)");
	let configuration = normalize(options);
	let onChange = options?.onChange;
	let destroyed = false;
	let tabs = [];
	let selected = 0;
	let frameId = 0;
	let last = 0;
	let peakStretch = 1;
	const x = {
		x: 0,
		v: 0
	};
	const sx = {
		x: 1,
		v: 0
	};
	const sy = {
		x: 1,
		v: 0
	};
	const names = () => Array.from({ length: configuration.tabCount }, (_, index) => configuration["tab" + (index + 1)]);
	const target = () => selected * configuration.tabWidth;
	const getState = () => ({
		ready: !destroyed,
		selected,
		selectedLabel: names()[selected],
		tabCount: configuration.tabCount,
		moving: Boolean(frameId) && (Math.abs(x.v) > 4 || Math.abs(target() - x.x) > .5),
		stretch: Number(sx.x.toFixed(4)),
		peakStretch: Number(peakStretch.toFixed(4)),
		lensX: Number(x.x.toFixed(2)),
		refraction: glass.refracts ? "bend" : "blur",
		configuration: { ...configuration }
	});
	function tick(now) {
		frameId = 0;
		const dt = last ? Math.min(.05, Math.max(0, (now - last) / 1e3)) : 1 / 60;
		last = now;
		const goal = target();
		if (reduced?.matches) {
			x.x = goal;
			x.v = sx.v = sy.v = 0;
			sx.x = sy.x = 1;
		} else {
			const speed = configuration.speed / 100;
			x.v += ((goal - x.x) * 170 * speed * speed - x.v * 20 * speed) * dt;
			x.x += x.v * dt;
			const pull = Math.min(.6, Math.abs(x.v) / (configuration.height * 18.7)) * configuration.stretch / 100;
			sx.v += ((1 + pull - sx.x) * 300 - sx.v * 12) * dt;
			sx.x += sx.v * dt;
			sy.v += ((1 - pull * .45 - sy.x) * 300 - sy.v * 12) * dt;
			sy.x += sy.v * dt;
			peakStretch = Math.max(peakStretch, sx.x);
		}
		paint();
		if (Math.abs(x.v) > .05 || Math.abs(goal - x.x) > .05 || Math.abs(sx.v) > .002 || Math.abs(sx.x - 1) > 5e-4 || Math.abs(sy.x - 1) > 5e-4) frameId = view.requestAnimationFrame(tick);
		else {
			x.x = goal;
			paint();
			last = 0;
		}
	}
	function paint() {
		lens.style.setProperty("--gtb-x", x.x.toFixed(2) + "px");
		lens.style.setProperty("--gtb-sx", sx.x.toFixed(4));
		lens.style.setProperty("--gtb-sy", sy.x.toFixed(4));
	}
	function kick() {
		if (!frameId && !destroyed) frameId = view.requestAnimationFrame(tick);
	}
	function mark() {
		tabs.forEach((button, index) => {
			const on = index === selected;
			button.setAttribute("aria-selected", String(on));
			button.tabIndex = on ? 0 : -1;
		});
		root.dataset.selected = String(selected);
	}
	function buildTabs() {
		const labels = names();
		while (tabs.length > labels.length) tabs.pop().remove();
		while (tabs.length < labels.length) {
			const button = doc.createElement("button");
			button.type = "button";
			button.className = "gtb-tab";
			button.setAttribute("role", "tab");
			row.append(button);
			tabs.push(button);
		}
		labels.forEach((name, index) => {
			tabs[index].textContent = name;
		});
		mark();
	}
	function select(index, { focus = false, announce = true } = {}) {
		if (destroyed) return false;
		const next = Math.max(0, Math.min(configuration.tabCount - 1, Math.round(Number(index) || 0)));
		if (focus) tabs[next]?.focus();
		if (next === selected) return false;
		selected = next;
		peakStretch = 1;
		mark();
		kick();
		const name = names()[selected];
		if (announce) live.textContent = name;
		onChange?.(selected, name);
		return true;
	}
	function buildGlass() {
		const lensHeight = configuration.height * 1.25;
		const bezel = lensHeight * .27 * configuration.thickness / 100;
		glass.clear();
		glass.apply(lens, configuration.tabWidth, lensHeight, {
			bezel,
			scale: bezel * 2.5 * configuration.refraction / 100,
			mag: configuration.magnify / 100
		});
	}
	function update(patch = {}) {
		if (destroyed) return;
		configuration = normalize({
			...configuration,
			...patch
		});
		if (Object.hasOwn(patch, "onChange")) onChange = patch.onChange;
		const set = (name, value) => root.style.setProperty("--gtb-" + name, value);
		set("count", String(configuration.tabCount));
		set("tab-width", configuration.tabWidth + "px");
		set("height", configuration.height + "px");
		set("font-size", configuration.fontSize + "px");
		set("ink", configuration.labelColor);
		selected = Math.min(selected, configuration.tabCount - 1);
		x.x = target();
		x.v = 0;
		buildTabs();
		buildGlass();
		fit.measure();
		kick();
	}
	function reset() {
		if (destroyed) return;
		selected = 0;
		peakStretch = 1;
		live.textContent = "";
		mark();
		kick();
	}
	const events = new AbortController();
	row.addEventListener("click", (event) => {
		const index = tabs.indexOf(event.target.closest?.(".gtb-tab"));
		if (index >= 0) select(index);
	}, { signal: events.signal });
	row.addEventListener("keydown", (event) => {
		const index = tabs.indexOf(event.target.closest?.(".gtb-tab"));
		if (index < 0) return;
		const count = tabs.length;
		const moves = {
			ArrowRight: index + 1,
			ArrowDown: index + 1,
			ArrowLeft: index - 1,
			ArrowUp: index - 1,
			Home: 0,
			End: count - 1
		};
		if (!(event.key in moves)) return;
		event.preventDefault();
		select((moves[event.key] + count) % count, { focus: true });
	}, { signal: events.signal });
	update();
	host.append(root);
	fit.measure();
	return {
		root,
		get button() {
			return tabs[selected];
		},
		ready: Promise.resolve(),
		update,
		select: (index) => select(index),
		reset,
		getState,
		destroy() {
			if (destroyed) return;
			destroyed = true;
			if (frameId) view.cancelAnimationFrame(frameId);
			events.abort();
			fit.disconnect();
			glass.destroy();
			root.remove();
		}
	};
}
var saved = {
	"mediaProvenance": [],
	"assetId": "glass-tabs",
	"assetVersion": "0.1.0-prototype.1",
	"configurationSchemaVersion": 1,
	"values": {
		"schemaVersion": 1,
		"tabCount": 6,
		"tab1": "Philosophy",
		"tab2": "Workflow",
		"tab3": "Lab",
		"tab4": "Engine",
		"tab5": "Media",
		"tab6": "Status",
		"tabWidth": 60,
		"height": 24,
		"fontSize": 8,
		"thickness": 100,
		"refraction": 100,
		"magnify": 125,
		"labelColor": "#ffffff",
		"speed": 100,
		"stretch": 100
	}
};
if (saved.assetId !== configurationContract.templateId || saved.configurationSchemaVersion !== configurationContract.schemaVersion) throw new Error("Settings do not match this asset configuration contract.");
var values = configurationContract.normalize(saved.values);
if (JSON.stringify(values) !== JSON.stringify(saved.values)) throw new Error("Settings are invalid for this package. Export them again.");
var glass_tabs_options_default = configurationContract.toRuntimeOptions(values);
var SECTIONS = [
	"philosophy",
	"workflow",
	"lab",
	"engine",
	"media",
	"status"
];
function Nav() {
	const [solid, setSolid] = (0, import_react.useState)(false);
	const header = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const f = () => setSolid(window.scrollY > 40);
		f();
		window.addEventListener("scroll", f, { passive: true });
		return () => window.removeEventListener("scroll", f);
	}, []);
	(0, import_react.useEffect)(() => {
		const el = header.current;
		if (!el) return;
		const set = () => document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
		set();
		const ro = new ResizeObserver(set);
		ro.observe(el);
		let controller = null;
		let raf = 0;
		let activeRef = 0;
		let suppressScroll = false;
		let lastClick = 0;
		const host = el.querySelector(".glass-tabs-host");
		if (host && typeof window !== "undefined") {
			const scrollToSection = (id) => {
				const target = document.getElementById(id);
				if (!target) return;
				const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
				const offset = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 8;
				const top = target.getBoundingClientRect().top + window.scrollY - offset;
				window.scrollTo({
					top: Math.max(0, top),
					behavior: still ? "instant" : "smooth"
				});
			};
			controller = mountGlassTabs(host, {
				...glass_tabs_options_default,
				onChange: (index) => {
					if (suppressScroll) return;
					if (Date.now() - lastClick < 900) return;
					lastClick = Date.now();
					scrollToSection(SECTIONS[index] ?? SECTIONS[0]);
				}
			});
			const updateActive = () => {
				raf = 0;
				if (Date.now() - lastClick < 900) return;
				const headerH = (document.querySelector("header")?.getBoundingClientRect().height ?? 0) + 40;
				let next = 0;
				for (let i = 0; i < SECTIONS.length; i++) {
					const section = document.getElementById(SECTIONS[i]);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		ref: header,
		className: `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "glass border-x-0 border-t-0" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-4",
			"aria-label": "Main",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "#top",
				className: "flex items-center gap-2 font-display text-sm tracking-[0.3em]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-block h-3 w-3 rotate-45 border border-primary bg-primary/30",
					"aria-hidden": true
				}), " LITHIUM"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 items-center justify-end gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassTabs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: REPO,
					target: "_blank",
					rel: "noreferrer",
					className: "shrink-0 rounded-full border border-primary/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-primary transition hover:glow-cyan",
					children: "GitHub"
				})]
			})]
		})
	});
}
function SectionHead({ n, eyebrow, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "reveal mx-auto mb-12 max-w-3xl text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "eyebrow",
				children: [
					n,
					" — ",
					eyebrow
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl",
				children: title
			}),
			children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-5 text-muted-foreground md:text-lg",
				children
			})
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative h-[100svh] min-h-[640px] overflow-hidden scroll-mt-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "tech-grid absolute inset-0",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyScene, {
				eager: true,
				className: "absolute inset-0",
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrystalFallback, {}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreScene, { variant: "hero" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-5 pb-24 text-center md:justify-center md:pb-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "The Lithium Project"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: "MAXIMUM FUNCTIONALITY."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient block",
							children: "MINIMUM WASTE."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xl text-muted-foreground md:text-lg",
						children: "Rebuilding the applications you rely on. Preserving everything that matters. Removing everything that gets in the way."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: "#philosophy",
				className: "absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground",
				"aria-label": "Scroll to philosophy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-9 w-5 justify-center rounded-full border border-muted-foreground/50 pt-1.5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "animate-scrolldot h-1.5 w-1 rounded-full bg-primary" })
				}), "Scroll"]
			})
		]
	});
}
function Philosophy() {
	const ref = (0, import_react.useRef)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "philosophy",
		ref,
		className: "relative scroll-mt-24 py-28 md:py-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			n: "01",
			eyebrow: "The philosophy",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Performance should never come at the cost of ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-primary",
				children: "capability."
			})] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyScene, {
				className: "h-[380px] md:h-[520px]",
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrystalFallback, {}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhilosophyScene, { sectionRef: ref })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "space-y-4",
				children: [[
					[
						"Unnecessary processing",
						"disappears",
						"bg-destructive"
					],
					[
						"Inefficient implementations",
						"become optimised",
						"bg-warn"
					],
					[
						"Functionality",
						"remains intact",
						"bg-primary"
					],
					[
						"Performance",
						"improves",
						"bg-accent"
					]
				].map(([a, b, c], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "reveal glass flex items-center gap-4 rounded-lg p-5",
					style: { transitionDelay: `${i * 120}ms` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `h-2.5 w-2.5 shrink-0 rounded-full ${c}`,
						"aria-hidden": true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: a
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [b, "."]
						})
					] })]
				}, a)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "reveal pt-2 font-mono text-xs text-muted-foreground",
					children: "Scroll to watch the application streamline. Red blocks: waste. Amber: slow. Cyan: functionality kept."
				})]
			})]
		})]
	});
}
function Workflow() {
	const menu = (0, import_react.useRef)(null);
	const mirror = (0, import_react.useCallback)((index) => {
		const url = index === null ? window.location.pathname + window.location.search : `#stage-${index + 1}`;
		window.history.replaceState(window.history.state, "", url);
	}, []);
	(0, import_react.useEffect)(() => {
		const open = () => {
			const m = /^#stage-([1-9])$/.exec(window.location.hash);
			if (m) menu.current?.openStage(Number(m[1]) - 1);
		};
		open();
		window.addEventListener("hashchange", open);
		return () => window.removeEventListener("hashchange", open);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "workflow",
		className: "relative scroll-mt-24 overflow-hidden bg-card/40 py-24 md:py-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "tech-grid absolute inset-0 opacity-60",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				n: "02",
				eyebrow: "Development workflow",
				title: "Nine stages. One engineered path.",
				children: "Open the workflow menu and pick a band to read its stage."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowMenu, {
					ref: menu,
					onStageChange: mirror
				})
			})]
		})]
	});
}
function useInView() {
	const ref = (0, import_react.useRef)(null);
	const [v, setV] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const io = new IntersectionObserver((e) => {
			if (e[0]?.isIntersecting) setV(true);
		}, { threshold: .2 });
		if (ref.current) io.observe(ref.current);
		return () => io.disconnect();
	}, []);
	return [ref, v];
}
function Lab() {
	const [ref, seen] = useInView();
	const [mode, setMode] = (0, import_react.useState)("both");
	const [sel, setSel] = (0, import_react.useState)(0);
	const m = BENCHMARKS.metrics[sel];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "lab",
		className: "relative scroll-mt-24 py-28 md:py-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			n: "03",
			eyebrow: "Performance laboratory",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Measured, not ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-accent",
				children: "claimed."
			})] }),
			children: "Every number here is an illustrative placeholder, indexed to 100 for the original. Real measurements replace them as Stage 1 produces them."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			ref,
			className: "mx-auto max-w-7xl px-5",
			children: [
				!BENCHMARKS.measured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mx-auto mb-8 w-fit rounded-full border border-warn/50 bg-warn/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-warn",
					children: "Illustrative placeholder values — not benchmark results"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-[1.3fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-xl p-6 md:p-8 [perspective:1200px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs text-muted-foreground",
									children: [BENCHMARKS.app, " · index (original = 100)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex rounded-full border p-1 font-mono text-[11px]",
									role: "radiogroup",
									"aria-label": "Comparison mode",
									children: [
										"both",
										"original",
										"optimised"
									].map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										role: "radio",
										"aria-checked": mode === k,
										onClick: () => setMode(k),
										className: `rounded-full px-3 py-1 capitalize ${mode === k ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`,
										children: k
									}, k))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3 [transform:rotateX(8deg)]",
								children: BENCHMARKS.metrics.map((x, i) => {
									const max = Math.max(x.original, x.optimised);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => setSel(i),
										className: `grid w-full grid-cols-[8.5rem_1fr] items-center gap-3 rounded-md p-2 text-left transition ${sel === i ? "bg-primary/5 ring-1 ring-primary/40" : "hover:bg-muted/40"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: x.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "space-y-1",
											children: [mode !== "optimised" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block h-2 rounded-full bg-muted-foreground/40 transition-all duration-1000",
												style: { width: seen ? `${x.original / max * 100}%` : "0%" }
											}), mode !== "original" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block h-2 rounded-full bg-gradient-to-r from-accent to-primary transition-all delay-300 duration-1000",
												style: { width: seen ? `${x.optimised / max * 100}%` : "0%" }
											})]
										})]
									}, x.key);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex gap-5 font-mono text-[11px] text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "h-2 w-4 rounded bg-muted-foreground/40" }), "Original"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "h-2 w-4 rounded bg-primary" }), "Optimised target"]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {
							metric: m,
							seen
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass rounded-xl p-6 glow-cyan",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow",
									children: "Cold-start objective"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 font-display text-4xl font-bold md:text-5xl",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-primary",
										children: "5×"
									}), " FASTER COLD START"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted-foreground",
									children: "The target — not a result. Achieved without removing a single capability the original offers."
								})
							]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-6 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-xl p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-accent",
							children: "Warm start"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3",
							children: "Warm starts should feel instantaneous — the app is simply ready."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-xl p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-accent",
							children: "Background process"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3",
							children: "Always optional. Off means off. On means a near-zero idle footprint."
						})]
					})]
				})
			]
		})]
	});
}
function Gauge({ metric, seen }) {
	const r = 70, C = Math.PI * r;
	const ratio = metric.lowerIsBetter ? metric.optimised / metric.original : metric.original / metric.optimised;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "glass rounded-xl p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground",
			children: [metric.label, " · placeholder"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 180 100",
			className: "mx-auto mt-2 w-full max-w-xs",
			role: "img",
			"aria-label": `${metric.label}: optimised ${metric.optimised} vs original ${metric.original} (index)`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: `M20 90 A${r} ${r} 0 0 1 160 90`,
					fill: "none",
					stroke: "var(--muted)",
					strokeWidth: "10",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: `M20 90 A${r} ${r} 0 0 1 160 90`,
					fill: "none",
					stroke: "var(--accent)",
					strokeOpacity: "0.5",
					strokeWidth: "10",
					strokeLinecap: "round",
					strokeDasharray: C,
					strokeDashoffset: seen ? 0 : C,
					style: { transition: "stroke-dashoffset 1s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: `M20 90 A${r} ${r} 0 0 1 160 90`,
					fill: "none",
					stroke: "var(--primary)",
					strokeWidth: "10",
					strokeLinecap: "round",
					strokeDasharray: C,
					strokeDashoffset: seen ? C * (1 - ratio) : C,
					style: { transition: "stroke-dashoffset 1.2s .2s" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "90",
					y: "80",
					textAnchor: "middle",
					fill: "var(--foreground)",
					fontSize: "22",
					fontFamily: "Unbounded",
					children: metric.optimised
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("text", {
					x: "90",
					y: "96",
					textAnchor: "middle",
					fill: "var(--muted-foreground)",
					fontSize: "8",
					fontFamily: "JetBrains Mono",
					children: [
						"vs ",
						metric.original,
						" original · ",
						metric.lowerIsBetter ? "lower" : "higher",
						" is better"
					]
				})
			]
		})]
	});
}
function Engine() {
	const [sel, setSel] = (0, import_react.useState)("core");
	const part = ENGINE_PARTS.find((p) => p.id === sel);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "engine",
		className: "relative scroll-mt-24 overflow-hidden py-28 md:py-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--accent)_14%,transparent),transparent_65%)]",
			"aria-hidden": true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				n: "04",
				eyebrow: "Engineering environment",
				title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Improve the implementation. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: "Keep the features."
				})] }),
				children: "Select a component to inspect its role. Pulses show information flowing through the application."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl gap-6 px-5 lg:grid-cols-[1.6fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyScene, {
					className: "h-[420px] md:h-[560px]",
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrystalFallback, {}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EngineScene, {
						selected: sel,
						onSelect: setSel
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: ENGINE_PARTS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setSel(p.id),
							"aria-pressed": sel === p.id,
							className: `rounded-full border px-3 py-1.5 font-mono text-[11px] transition ${sel === p.id ? "border-primary text-primary glow-cyan" : "text-muted-foreground hover:border-primary/40"}`,
							children: p.name
						}, p.id))
					}), part && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass mt-2 rounded-xl p-6 animate-in fade-in zoom-in-95 duration-300",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `eyebrow ${part.color === "violet" ? "text-accent" : ""}`,
								children: "Component"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-2xl",
								children: part.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-muted-foreground",
								children: part.role
							})
						]
					}, part.id)]
				})]
			})]
		})]
	});
}
function Media() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "media",
		className: "relative scroll-mt-24 bg-card/40 py-28 md:py-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			n: "05",
			eyebrow: "First project",
			title: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Windows 11 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-gradient",
				children: "Media Player"
			})] }),
			children: "The first application under investigation."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyScene, {
				className: "h-[340px] md:h-[480px]",
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrystalFallback, {}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaScene, {})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground",
					children: "Intended direction"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: MEDIA_GOALS.map((g, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "reveal flex items-center justify-between rounded-lg border p-4 transition hover:border-primary/40",
						style: { transitionDelay: `${i * 80}ms` },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: g.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-accent/50 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent",
							children: g.state === "planned" ? "Planned" : "Implemented"
						})]
					}, g.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 font-mono text-xs text-muted-foreground",
					children: "Nothing is implemented yet. Every item above is a planned improvement."
				})
			] })]
		})]
	});
}
var STATUS_STYLE = {
	"not-started": "border-border text-muted-foreground",
	"in-progress": "border-primary text-primary",
	completed: "border-ok text-ok",
	"needs-testing": "border-warn text-warn"
};
function Status() {
	const counts = STAGES.reduce((a, s) => ({
		...a,
		[s.status]: (a[s.status] ?? 0) + 1
	}), {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "status",
		className: "relative scroll-mt-24 py-28 md:py-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			n: "06",
			eyebrow: "Project status",
			title: "Where things actually stand."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl px-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-6 flex flex-wrap justify-center gap-3",
				children: Object.keys(STATUS_LABEL).map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: `rounded-full border px-3 py-1 font-mono text-[11px] ${STATUS_STYLE[k]}`,
					children: [
						STATUS_LABEL[k],
						" · ",
						counts[k] ?? 0
					]
				}, k))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "divide-y overflow-hidden rounded-xl border",
				children: STAGES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-4 bg-card/40 px-5 py-4 transition hover:bg-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-xs text-muted-foreground",
							children: String(s.id).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1",
							children: s.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest ${STATUS_STYLE[s.status]}`,
							children: STATUS_LABEL[s.status]
						})
					]
				}, s.id))
			})]
		})]
	});
}
function Footer() {
	const links = [
		["GitHub repository", REPO],
		["Development workflow", `${REPO}#readme`],
		["Project rules", REPO],
		["Performance standards", REPO]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "relative h-[90svh] min-h-[560px] overflow-hidden border-t",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LazyScene, {
				className: "absolute inset-0",
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrystalFallback, {}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoreScene, { variant: "footer" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex h-full flex-col items-center justify-end px-5 pb-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl font-bold tracking-[0.2em] md:text-6xl",
						children: "PROJECT LITHIUM"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground",
						children: "Maximum Functionality. Minimum Waste."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em]",
						children: links.map(([l, h]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: h,
							target: "_blank",
							rel: "noreferrer",
							className: "text-muted-foreground transition hover:text-primary",
							children: [l, " ↗"]
						}) }, l))
					})
				]
			})
		]
	});
}
function useReveal() {
	(0, import_react.useEffect)(() => {
		const els = document.querySelectorAll(".reveal");
		const io = new IntersectionObserver((es) => es.forEach((e) => {
			if (e.isIntersecting) {
				e.target.classList.add("in");
				io.unobserve(e.target);
			}
		}), { threshold: .15 });
		els.forEach((el) => io.observe(el));
		return () => io.disconnect();
	}, []);
}
function Index() {
	useReveal();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "overflow-x-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Philosophy, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lab, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Engine, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Media, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Status, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
//#endregion
export { Index as component };
