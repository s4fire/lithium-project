import { i as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as ENGINE_LINKS, o as STAGES, r as ENGINE_PARTS } from "./lithium-data-D-Aiz93u.mjs";
import { O as MathUtils, W as Vector3, b as IcosahedronGeometry, c as BufferAttribute, f as Color, l as BufferGeometry, u as CatmullRomCurve3 } from "../_libs/monogrid__gainmap-js+three.mjs";
import { a as Line, i as RoundedBox, n as Environment, o as Canvas, r as Float, s as useFrame, t as Lightformer } from "../_libs/@react-three/drei~scenes-DM7FNUzS+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scenes-DM7FNUzS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CYAN = "#00D9FF";
var VIOLET = "#865BFF";
var GREY = "#A6B0C0";
var BG = "#080B10";
function Lights() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .25 }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
			position: [
				4,
				3,
				4
			],
			intensity: 40,
			color: CYAN
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointLight", {
			position: [
				-4,
				-2,
				3
			],
			intensity: 30,
			color: VIOLET
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Environment, {
			resolution: 128,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightformer, {
					intensity: 2,
					position: [
						0,
						5,
						0
					],
					scale: [
						10,
						10,
						1
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightformer, {
					intensity: 1.4,
					color: CYAN,
					position: [
						-5,
						1,
						-1
					],
					"rotation-y": Math.PI / 2,
					scale: [
						20,
						1,
						1
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightformer, {
					intensity: 1.4,
					color: VIOLET,
					position: [
						5,
						-1,
						-1
					],
					"rotation-y": -Math.PI / 2,
					scale: [
						20,
						1,
						1
					]
				})
			]
		})
	] });
}
function Shell({ children, camZ = 7, onReady }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		dpr: [1, 1.75],
		camera: {
			position: [
				0,
				0,
				camZ
			],
			fov: 42
		},
		gl: {
			antialias: true,
			alpha: true,
			powerPreference: "high-performance"
		},
		onCreated: () => onReady?.(),
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lights, {})]
	});
}
function Dust({ count = 400, radius = 9 }) {
	const ref = (0, import_react.useRef)(null);
	const geo = (0, import_react.useMemo)(() => {
		const p = new Float32Array(count * 3);
		for (let i = 0; i < count; i++) {
			const r = radius * Math.cbrt(Math.random());
			const t = Math.random() * Math.PI * 2, f = Math.acos(2 * Math.random() - 1);
			p.set([
				r * Math.sin(f) * Math.cos(t),
				r * Math.sin(f) * Math.sin(t),
				r * Math.cos(f)
			], i * 3);
		}
		const g = new BufferGeometry();
		g.setAttribute("position", new BufferAttribute(p, 3));
		return g;
	}, [count, radius]);
	useFrame((_, d) => {
		if (ref.current) ref.current.rotation.y += Math.min(d, .05) * .02;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("points", {
		ref,
		geometry: geo,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pointsMaterial", {
			size: .025,
			color: CYAN,
			transparent: true,
			opacity: .55,
			sizeAttenuation: true,
			depthWrite: false
		})
	});
}
function Core({ variant }) {
	const group = (0, import_react.useRef)(null);
	const inner = (0, import_react.useRef)(null);
	const rings = (0, import_react.useRef)(null);
	const shellGeo = (0, import_react.useMemo)(() => new IcosahedronGeometry(1.6, 0), []);
	useFrame((state, delta) => {
		const dt = Math.min(delta, .05);
		const g = group.current;
		if (!g) return;
		const vh = window.innerHeight || 1;
		const s = variant === "hero" ? Math.min(window.scrollY / vh, 1.2) : 0;
		g.rotation.y += dt * .18;
		g.rotation.x += (state.pointer.y * .35 - g.rotation.x) * (1 - Math.exp(-3 * dt));
		g.rotation.z += (-state.pointer.x * .25 - g.rotation.z) * (1 - Math.exp(-3 * dt));
		g.position.y = -s * 1.2;
		g.scale.setScalar(1 + s * .35);
		state.camera.position.z = 7 - s * 2.2;
		state.camera.position.x += (state.pointer.x * .6 - state.camera.position.x) * (1 - Math.exp(-2 * dt));
		state.camera.lookAt(0, 0, 0);
		if (inner.current) {
			inner.current.rotation.y -= dt * .6;
			inner.current.rotation.x += dt * .3;
		}
		if (rings.current) rings.current.children.forEach((r, i) => {
			r.rotation.z += dt * (.2 + i * .12) * (i % 2 ? -1 : 1);
			r.rotation.x = 1.2 + s * (i + 1) * .6;
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: group,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("mesh", {
				geometry: shellGeo,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
					color: "#0d1a26",
					metalness: .6,
					roughness: .08,
					clearcoat: 1,
					clearcoatRoughness: .05,
					transparent: true,
					opacity: .42,
					flatShading: true,
					envMapIntensity: 2.2,
					side: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("lineSegments", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("edgesGeometry", { args: [shellGeo] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("lineBasicMaterial", {
				color: CYAN,
				transparent: true,
				opacity: .8
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
				ref: inner,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("octahedronGeometry", { args: [.95, 0] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: VIOLET,
						wireframe: true,
						emissive: VIOLET,
						emissiveIntensity: .8
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						rotation: [
							.6,
							.4,
							0
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("octahedronGeometry", { args: [.7, 0] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
							color: CYAN,
							wireframe: true,
							emissive: CYAN,
							emissiveIntensity: .8
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("icosahedronGeometry", { args: [.34, 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
						color: "#ffffff",
						emissive: CYAN,
						emissiveIntensity: 2.5,
						flatShading: true
					})] }),
					Array.from({ length: 8 }).map((_, i) => {
						const a = i / 8 * Math.PI * 2;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
							position: [
								Math.cos(a) * .62,
								Math.sin(a * 2) * .25,
								Math.sin(a) * .62
							],
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
								.05,
								12,
								12
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
								emissive: i % 2 ? VIOLET : CYAN,
								emissiveIntensity: 3,
								color: "#000"
							})]
						}, i);
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
				ref: rings,
				children: [
					2.2,
					2.6,
					3.05
				].map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
					rotation: [
						1.2,
						0,
						0
					],
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
						r,
						.006 + i * .002,
						8,
						160
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
						color: i === 1 ? VIOLET : CYAN,
						transparent: true,
						opacity: .55 - i * .12
					})]
				}, r))
			})
		]
	});
}
function CoreScene({ variant = "hero", onReady }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
		onReady,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
				attach: "fog",
				args: [
					BG,
					6,
					16
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Core, { variant }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dust, { count: variant === "hero" ? 500 : 250 })
		]
	});
}
function PhilosophySceneInner({ sectionRef }) {
	const nodes = (0, import_react.useMemo)(() => {
		const out = [];
		let k = 0;
		for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 0; z++) {
			const r = k++ * 7 % 10;
			out.push({
				p: [
					x * 1.1,
					y * 1.1,
					z * 1.1
				],
				kind: r < 3 ? "waste" : r < 6 ? "slow" : "keep"
			});
		}
		return out;
	}, []);
	const refs = (0, import_react.useRef)([]);
	const group = (0, import_react.useRef)(null);
	const prog = (0, import_react.useRef)(0);
	const c = (0, import_react.useMemo)(() => ({
		cyan: new Color(CYAN),
		grey: new Color("#5a3340"),
		slow: new Color("#7a6a52")
	}), []);
	useFrame((state, delta) => {
		const el = sectionRef.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		const target = MathUtils.clamp((window.innerHeight * .6 - r.top) / (r.height * .7), 0, 1);
		prog.current += (target - prog.current) * (1 - Math.exp(-4 * Math.min(delta, .05)));
		const t = prog.current;
		if (group.current) {
			group.current.rotation.y = -.5 + t * .9 + state.pointer.x * .15;
			group.current.rotation.x = .35 + state.pointer.y * .1;
		}
		nodes.forEach((n, i) => {
			const m = refs.current[i];
			if (!m) return;
			const mat = m.material;
			if (n.kind === "waste") {
				const s = Math.max(0, 1 - t * 1.6);
				m.scale.setScalar(s * .9 + 1e-4);
				mat.color.copy(c.grey);
				mat.emissive.copy(c.grey);
				mat.emissiveIntensity = .3;
			} else if (n.kind === "slow") {
				const k = MathUtils.smoothstep(t, .3, .85);
				m.scale.set(1.25 - k * .6, 1.25 - k * .6, 1.25 - k * .6);
				mat.color.copy(c.slow).lerp(c.cyan, k);
				mat.emissive.copy(c.slow).lerp(c.cyan, k);
				mat.emissiveIntensity = .15 + k * .6;
				m.rotation.y = k * Math.PI * .5;
			} else {
				const pulse = .65 + Math.sin(state.clock.elapsedTime * 2 + i) * .03 * t;
				m.scale.setScalar(pulse);
				mat.emissiveIntensity = .25 + t * .5;
			}
		});
	});
	const links = (0, import_react.useMemo)(() => {
		const L = [];
		const keep = nodes.filter((n) => n.kind !== "waste");
		keep.forEach((a, i) => keep.slice(i + 1).forEach((b) => {
			if (Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]) < 1.2) L.push([new Vector3(...a.p), new Vector3(...b.p)]);
		}));
		return L;
	}, [nodes]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: group,
		children: [nodes.map((n, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			position: n.p,
			ref: (m) => {
				refs.current[i] = m;
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				.7,
				.7,
				.7
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
				color: n.kind === "keep" ? CYAN : GREY,
				emissive: n.kind === "keep" ? VIOLET : GREY,
				metalness: .7,
				roughness: .25
			})]
		}, i)), links.map(([a, b], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
			points: [a, b],
			color: CYAN,
			lineWidth: 1,
			transparent: true,
			opacity: .35
		}, i))]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dust, {
		count: 150,
		radius: 7
	})] });
}
function PhilosophyScene(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		camZ: 8,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhilosophySceneInner, { ...props })
	});
}
function Rig({ active }) {
	const cam = (0, import_react.useRef)(new Vector3());
	useFrame((s, d) => {
		const [x] = stagePos(active);
		cam.current.set(x * .55 + s.pointer.x * .4, 1.2 + s.pointer.y * .3, 7.5);
		s.camera.position.lerp(cam.current, 1 - Math.exp(-2.5 * Math.min(d, .05)));
		s.camera.lookAt(x * .45, 0, 0);
	});
	return null;
}
function stagePos(i) {
	const t = i / 8;
	return [
		(t - .5) * 9,
		Math.sin(t * Math.PI * 2) * .9,
		Math.cos(t * Math.PI * 2) * .9 - .4
	];
}
function StageNode({ i, active, onSelect }) {
	const ref = (0, import_react.useRef)(null);
	const [hover, setHover] = (0, import_react.useState)(false);
	const isActive = active === i, done = i < active;
	useFrame((_, d) => {
		const g = ref.current;
		if (!g) return;
		const dt = Math.min(d, .05);
		g.rotation.y += dt * (isActive ? 1.6 : .3);
		g.rotation.x += dt * (isActive ? .8 : .1);
		const target = isActive ? 1.5 : hover ? 1.15 : .85;
		g.scale.setScalar(MathUtils.lerp(g.scale.x, target, 1 - Math.exp(-6 * dt)));
		g.position.y = stagePos(i)[1] + (isActive ? .5 : 0);
	});
	const color = isActive ? CYAN : done ? VIOLET : GREY;
	const geo = i % 3 === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("octahedronGeometry", { args: [.32, 0] }) : i % 3 === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("icosahedronGeometry", { args: [.3, 0] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dodecahedronGeometry", { args: [.3, 0] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref,
		position: stagePos(i),
		onClick: (e) => {
			e.stopPropagation();
			onSelect(i);
		},
		onPointerOver: (e) => {
			e.stopPropagation();
			setHover(true);
			document.body.style.cursor = "pointer";
		},
		onPointerOut: () => {
			setHover(false);
			document.body.style.cursor = "";
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", { children: [geo, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
			color,
			emissive: color,
			emissiveIntensity: isActive ? 1.2 : .25,
			metalness: .5,
			roughness: .15,
			clearcoat: 1,
			flatShading: true
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			scale: 1.6,
			children: [geo, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
				color,
				wireframe: true,
				transparent: true,
				opacity: isActive ? .6 : .15
			})]
		})]
	});
}
function Pulse({ points }) {
	const ref = (0, import_react.useRef)(null);
	const curve = (0, import_react.useMemo)(() => new CatmullRomCurve3(points), [points]);
	useFrame((s) => {
		const t = s.clock.elapsedTime * .08 % 1;
		ref.current?.position.copy(curve.getPoint(t));
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			.06,
			12,
			12
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: CYAN })]
	});
}
function WorkflowSceneInner({ active, onSelect }) {
	const pts = (0, import_react.useMemo)(() => {
		return new CatmullRomCurve3(STAGES.map((_, i) => new Vector3(...stagePos(i)))).getPoints(160);
	}, []);
	const doneCount = Math.round(active / 8 * 160);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rig, { active }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
			points: pts,
			color: GREY,
			lineWidth: 1,
			transparent: true,
			opacity: .25
		}),
		doneCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
			points: pts.slice(0, doneCount + 1),
			color: VIOLET,
			lineWidth: 2.5
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pulse, { points: pts }),
		STAGES.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageNode, {
			i,
			active,
			onSelect
		}, i)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("gridHelper", {
			args: [
				24,
				48,
				"#1b2533",
				"#121a25"
			],
			position: [
				0,
				-1.8,
				0
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dust, {
			count: 120,
			radius: 8
		})
	] });
}
function WorkflowScene(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		camZ: 7.5,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkflowSceneInner, { ...props })
	});
}
function Flow({ a, b, speed }) {
	const ref = (0, import_react.useRef)(null);
	useFrame((s) => {
		const t = s.clock.elapsedTime * speed % 1;
		ref.current?.position.lerpVectors(a, b, t);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			.05,
			10,
			10
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: CYAN })]
	});
}
function EngineSceneInner({ selected, onSelect }) {
	const group = (0, import_react.useRef)(null);
	const pos = (0, import_react.useMemo)(() => Object.fromEntries(ENGINE_PARTS.map((p) => [p.id, new Vector3(...p.pos)])), []);
	useFrame((s, d) => {
		if (!group.current) return;
		const dt = Math.min(d, .05);
		group.current.rotation.y += (s.pointer.x * .5 - group.current.rotation.y) * (1 - Math.exp(-2 * dt));
		group.current.rotation.x += (-s.pointer.y * .2 - group.current.rotation.x) * (1 - Math.exp(-2 * dt));
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: group,
		position: [
			0,
			.6,
			0
		],
		children: [ENGINE_LINKS.map(([a, b], i) => {
			const hot = selected === a || selected === b;
			const pa = pos[a], pb = pos[b];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
				points: [pa, pb],
				color: hot ? CYAN : GREY,
				lineWidth: hot ? 2.2 : 1,
				transparent: true,
				opacity: hot ? .95 : .3
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, {
				a: pa,
				b: pb,
				speed: .25 + i % 3 * .1
			})] }, i);
		}), ENGINE_PARTS.map((p) => {
			const col = p.color === "cyan" ? CYAN : p.color === "violet" ? VIOLET : GREY;
			const on = selected === p.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Float, {
				speed: 1.4,
				rotationIntensity: .3,
				floatIntensity: .3,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
					position: p.pos,
					onClick: (e) => {
						e.stopPropagation();
						onSelect(p.id);
					},
					onPointerOver: () => {
						document.body.style.cursor = "pointer";
					},
					onPointerOut: () => {
						document.body.style.cursor = "";
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
						args: p.id === "core" ? [
							1.4,
							1.4,
							1.4
						] : [
							1.3,
							.55,
							.9
						],
						radius: .08,
						smoothness: 4,
						scale: on ? 1.15 : 1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
							color: "#121a26",
							metalness: .8,
							roughness: .2,
							clearcoat: 1,
							emissive: col,
							emissiveIntensity: on ? .55 : .08
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
						position: [
							0,
							0,
							p.id === "core" ? .71 : .46
						],
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [p.id === "core" ? .9 : .9, .06] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: col })]
					})]
				})
			}, p.id);
		})]
	}) });
}
function EngineScene(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		camZ: 10,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EngineSceneInner, { ...props })
	});
}
function MediaSceneInner() {
	const g = (0, import_react.useRef)(null);
	const disc = (0, import_react.useRef)(null);
	const bar = (0, import_react.useRef)(null);
	const eq = (0, import_react.useRef)([]);
	useFrame((s, d) => {
		const dt = Math.min(d, .05), t = s.clock.elapsedTime;
		if (g.current) {
			g.current.rotation.y += (s.pointer.x * .5 - .35 - g.current.rotation.y) * (1 - Math.exp(-3 * dt));
			g.current.rotation.x += (-s.pointer.y * .25 + .1 - g.current.rotation.x) * (1 - Math.exp(-3 * dt));
		}
		if (disc.current) disc.current.rotation.z -= dt * 1.2;
		if (bar.current) {
			const p = t * .05 % 1;
			bar.current.scale.x = Math.max(p, .001);
			bar.current.position.x = -1.6 + 1.6 * p;
		}
		eq.current.forEach((m, i) => {
			if (m) {
				const h = .15 + Math.abs(Math.sin(t * 3 + i * .7)) * .75;
				m.scale.y = h;
				m.position.y = -.1 + h * .35;
			}
		});
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("group", {
		ref: g,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RoundedBox, {
				args: [
					4,
					2.6,
					.24
				],
				radius: .12,
				smoothness: 5,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
					color: "#111722",
					metalness: .85,
					roughness: .22,
					clearcoat: 1,
					envMapIntensity: 1.5
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.25,
					.125
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [3.6, 1.7] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: "#05080c",
					metalness: .2,
					roughness: .1
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				ref: disc,
				position: [
					-1.05,
					.3,
					.14
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
					.12,
					.62,
					48
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshPhysicalMaterial", {
					color: "#1a2030",
					metalness: 1,
					roughness: .15,
					iridescence: 1,
					iridescenceIOR: 1.6,
					side: 2
				})]
			}),
			Array.from({ length: 14 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				ref: (m) => {
					eq.current[i] = m;
				},
				position: [
					0 + i * .12,
					.1,
					.14
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
					.07,
					1,
					.02
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: i % 4 === 0 ? VIOLET : CYAN })]
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-.85,
					.14
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [3.2, .03] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: GREY,
					transparent: true,
					opacity: .3
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				ref: bar,
				position: [
					-1.6,
					-.85,
					.141
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("planeGeometry", { args: [3.2, .035] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: CYAN })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					-1.08,
					.15
				],
				rotation: [
					0,
					0,
					-Math.PI / 2
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.12, 3] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: "#F4F7FB" })]
			}),
			[-.45, .45].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					x,
					-1.08,
					.15
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circleGeometry", { args: [.06, 16] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", { color: GREY })]
			}, x))
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dust, {
		count: 140,
		radius: 7
	})] });
}
function MediaScene() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		camZ: 7,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaSceneInner, {})
	});
}
//#endregion
export { CoreScene, EngineScene, MediaScene, PhilosophyScene, WorkflowScene, stagePos };
