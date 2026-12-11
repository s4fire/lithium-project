import { useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, Line, RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";
import { ENGINE_LINKS, ENGINE_PARTS, STAGES } from "@/lib/lithium-data";

const CYAN = "#00D9FF";
const VIOLET = "#865BFF";
const GREY = "#A6B0C0";
const BG = "#080B10";

function Lights() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[4, 3, 4]} intensity={40} color={CYAN} />
      <pointLight position={[-4, -2, 3]} intensity={30} color={VIOLET} />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 0]} scale={[10, 10, 1]} />
        <Lightformer intensity={1.4} color={CYAN} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 1, 1]} />
        <Lightformer intensity={1.4} color={VIOLET} position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[20, 1, 1]} />
      </Environment>
    </>
  );
}

function Shell({ children, camZ = 7, onReady }: { children: React.ReactNode; camZ?: number; onReady?: (() => void) | undefined }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, camZ], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
    >
      {children}
      <Lights />
    </Canvas>
  );
}

/* ---------- Particles ---------- */
function Dust({ count = 400, radius = 9 }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * Math.cbrt(Math.random());
      const t = Math.random() * Math.PI * 2, f = Math.acos(2 * Math.random() - 1);
      p.set([r * Math.sin(f) * Math.cos(t), r * Math.sin(f) * Math.sin(t), r * Math.cos(f)], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, [count, radius]);
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += Math.min(d, 0.05) * 0.02; });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.025} color={CYAN} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ---------- Lithium Core ---------- */
function Core({ variant }: { variant: "hero" | "footer" }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const shellGeo = useMemo(() => new THREE.IcosahedronGeometry(1.6, 0), []);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = group.current; if (!g) return;
    const vh = window.innerHeight || 1;
    const s = variant === "hero" ? Math.min(window.scrollY / vh, 1.2) : 0;
    g.rotation.y += dt * 0.18;
    g.rotation.x += (state.pointer.y * 0.35 - g.rotation.x) * (1 - Math.exp(-3 * dt));
    g.rotation.z += (-state.pointer.x * 0.25 - g.rotation.z) * (1 - Math.exp(-3 * dt));
    g.position.y = -s * 1.2;
    g.scale.setScalar(1 + s * 0.35);
    state.camera.position.z = 7 - s * 2.2;
    state.camera.position.x += (state.pointer.x * 0.6 - state.camera.position.x) * (1 - Math.exp(-2 * dt));
    state.camera.lookAt(0, 0, 0);
    if (inner.current) { inner.current.rotation.y -= dt * 0.6; inner.current.rotation.x += dt * 0.3; }
    if (rings.current) rings.current.children.forEach((r, i) => { r.rotation.z += dt * (0.2 + i * 0.12) * (i % 2 ? -1 : 1); r.rotation.x = 1.2 + s * (i + 1) * 0.6; });
  });
  return (
    <group ref={group}>
      {/* faceted outer crystal */}
      <mesh geometry={shellGeo}>
        <meshPhysicalMaterial color="#0d1a26" metalness={0.6} roughness={0.08} clearcoat={1} clearcoatRoughness={0.05} transparent opacity={0.42} flatShading envMapIntensity={2.2} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[shellGeo]} />
        <lineBasicMaterial color={CYAN} transparent opacity={0.8} />
      </lineSegments>
      {/* internal lattice */}
      <group ref={inner}>
        <mesh><octahedronGeometry args={[0.95, 0]} /><meshStandardMaterial color={VIOLET} wireframe emissive={VIOLET} emissiveIntensity={0.8} /></mesh>
        <mesh rotation={[0.6, 0.4, 0]}><octahedronGeometry args={[0.7, 0]} /><meshStandardMaterial color={CYAN} wireframe emissive={CYAN} emissiveIntensity={0.8} /></mesh>
        <mesh><icosahedronGeometry args={[0.34, 1]} /><meshStandardMaterial color="#ffffff" emissive={CYAN} emissiveIntensity={2.5} flatShading /></mesh>
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <mesh key={i} position={[Math.cos(a) * 0.62, Math.sin(a * 2) * 0.25, Math.sin(a) * 0.62]}><sphereGeometry args={[0.05, 12, 12]} /><meshStandardMaterial emissive={i % 2 ? VIOLET : CYAN} emissiveIntensity={3} color="#000" /></mesh>;
        })}
      </group>
      <group ref={rings}>
        {[2.2, 2.6, 3.05].map((r, i) => (
          <mesh key={r} rotation={[1.2, 0, 0]}><torusGeometry args={[r, 0.006 + i * 0.002, 8, 160]} /><meshBasicMaterial color={i === 1 ? VIOLET : CYAN} transparent opacity={0.55 - i * 0.12} /></mesh>
        ))}
      </group>
    </group>
  );
}

export function CoreScene({ variant = "hero", onReady }: { variant?: "hero" | "footer"; onReady?: (() => void) | undefined }) {
  return (
    <Shell onReady={onReady}>
      <fog attach="fog" args={[BG, 6, 16]} />
      <Core variant={variant} />
      <Dust count={variant === "hero" ? 500 : 250} />
    </Shell>
  );
}

/* ---------- Philosophy: bloated app streamlines ---------- */
type PhilNode = { p: [number, number, number]; kind: "keep" | "waste" | "slow" };
function PhilosophySceneInner({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const nodes = useMemo<PhilNode[]>(() => {
    const out: PhilNode[] = [];
    let k = 0;
    for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 0; z++) {
      const r = (k++ * 7) % 10;
      out.push({ p: [x * 1.1, y * 1.1, z * 1.1], kind: r < 3 ? "waste" : r < 6 ? "slow" : "keep" });
    }
    return out;
  }, []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const group = useRef<THREE.Group>(null);
  const prog = useRef(0);
  const c = useMemo(() => ({ cyan: new THREE.Color(CYAN), grey: new THREE.Color("#5a3340"), slow: new THREE.Color("#7a6a52") }), []);
  useFrame((state, delta) => {
    const el = sectionRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const target = THREE.MathUtils.clamp((window.innerHeight * 0.6 - r.top) / (r.height * 0.7), 0, 1);
    prog.current += (target - prog.current) * (1 - Math.exp(-4 * Math.min(delta, 0.05)));
    const t = prog.current;
    if (group.current) { group.current.rotation.y = -0.5 + t * 0.9 + state.pointer.x * 0.15; group.current.rotation.x = 0.35 + state.pointer.y * 0.1; }
    nodes.forEach((n, i) => {
      const m = refs.current[i]; if (!m) return;
      const mat = m.material as THREE.MeshStandardMaterial;
      if (n.kind === "waste") {
        const s = Math.max(0, 1 - t * 1.6); m.scale.setScalar(s * 0.9 + 0.0001);
        mat.color.copy(c.grey); mat.emissive.copy(c.grey); mat.emissiveIntensity = 0.3;
      } else if (n.kind === "slow") {
        const k = THREE.MathUtils.smoothstep(t, 0.3, 0.85);
        m.scale.set(1.25 - k * 0.6, 1.25 - k * 0.6, 1.25 - k * 0.6);
        mat.color.copy(c.slow).lerp(c.cyan, k); mat.emissive.copy(c.slow).lerp(c.cyan, k); mat.emissiveIntensity = 0.15 + k * 0.6;
        m.rotation.y = k * Math.PI * 0.5;
      } else {
        const pulse = 0.65 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.03 * t;
        m.scale.setScalar(pulse); mat.emissiveIntensity = 0.25 + t * 0.5;
      }
    });
  });
  const links = useMemo(() => {
    const L: [THREE.Vector3, THREE.Vector3][] = [];
    const keep = nodes.filter((n) => n.kind !== "waste");
    keep.forEach((a, i) => keep.slice(i + 1).forEach((b) => {
      const d = Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]);
      if (d < 1.2) L.push([new THREE.Vector3(...a.p), new THREE.Vector3(...b.p)]);
    }));
    return L;
  }, [nodes]);
  return (
    <>
      <group ref={group}>
        {nodes.map((n, i) => (
          <mesh key={i} position={n.p} ref={(m) => { refs.current[i] = m; }}>
            <boxGeometry args={[0.7, 0.7, 0.7]} />
            <meshStandardMaterial color={n.kind === "keep" ? CYAN : GREY} emissive={n.kind === "keep" ? VIOLET : GREY} metalness={0.7} roughness={0.25} />
          </mesh>
        ))}
        {links.map(([a, b], i) => <Line key={i} points={[a, b]} color={CYAN} lineWidth={1} transparent opacity={0.35} />)}
      </group>
      <Dust count={150} radius={7} />
    </>
  );
}

export function PhilosophyScene(props: Parameters<typeof PhilosophySceneInner>[0]) {
  return <Shell camZ={8}><PhilosophySceneInner {...props} /></Shell>;
}

/* ---------- Workflow helix ---------- */
function Rig({ active }: { active: number }) {
  const cam = useRef(new THREE.Vector3());
  useFrame((s, d) => {
    const [x] = stagePos(active);
    cam.current.set(x * 0.55 + s.pointer.x * 0.4, 1.2 + s.pointer.y * 0.3, 7.5);
    s.camera.position.lerp(cam.current, 1 - Math.exp(-2.5 * Math.min(d, 0.05)));
    s.camera.lookAt(x * 0.45, 0, 0);
  });
  return null;
}
export function stagePos(i: number): [number, number, number] {
  const t = i / 8;
  return [(t - 0.5) * 9, Math.sin(t * Math.PI * 2) * 0.9, Math.cos(t * Math.PI * 2) * 0.9 - 0.4];
}
function StageNode({ i, active, onSelect }: { i: number; active: number; onSelect: (i: number) => void }) {
  const ref = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const isActive = active === i, done = i < active;
  useFrame((_, d) => {
    const g = ref.current; if (!g) return;
    const dt = Math.min(d, 0.05);
    g.rotation.y += dt * (isActive ? 1.6 : 0.3);
    g.rotation.x += dt * (isActive ? 0.8 : 0.1);
    const target = isActive ? 1.5 : hover ? 1.15 : 0.85;
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, target, 1 - Math.exp(-6 * dt)));
    g.position.y = stagePos(i)[1] + (isActive ? 0.5 : 0);
  });
  const color = isActive ? CYAN : done ? VIOLET : GREY;
  const geo = i % 3 === 0 ? <octahedronGeometry args={[0.32, 0]} /> : i % 3 === 1 ? <icosahedronGeometry args={[0.3, 0]} /> : <dodecahedronGeometry args={[0.3, 0]} />;
  return (
    <group
      ref={ref}
      position={stagePos(i)}
      onClick={(e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); onSelect(i); }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
    >
      <mesh>{geo}<meshPhysicalMaterial color={color} emissive={color} emissiveIntensity={isActive ? 1.2 : 0.25} metalness={0.5} roughness={0.15} clearcoat={1} flatShading /></mesh>
      <mesh scale={1.6}>{geo}<meshBasicMaterial color={color} wireframe transparent opacity={isActive ? 0.6 : 0.15} /></mesh>
    </group>
  );
}
function Pulse({ points }: { points: THREE.Vector3[] }) {
  const ref = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  useFrame((s) => { const t = (s.clock.elapsedTime * 0.08) % 1; ref.current?.position.copy(curve.getPoint(t)); });
  return <mesh ref={ref}><sphereGeometry args={[0.06, 12, 12]} /><meshBasicMaterial color={CYAN} /></mesh>;
}
function WorkflowSceneInner({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
  const pts = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(STAGES.map((_, i) => new THREE.Vector3(...stagePos(i))));
    return c.getPoints(160);
  }, []);
  const doneCount = Math.round((active / 8) * 160);
  return (
    <>
      <Rig active={active} />
      <Line points={pts} color={GREY} lineWidth={1} transparent opacity={0.25} />
      {doneCount > 1 && <Line points={pts.slice(0, doneCount + 1)} color={VIOLET} lineWidth={2.5} />}
      <Pulse points={pts} />
      {STAGES.map((_, i) => <StageNode key={i} i={i} active={active} onSelect={onSelect} />)}
      <gridHelper args={[24, 48, "#1b2533", "#121a25"]} position={[0, -1.8, 0]} />
      <Dust count={120} radius={8} />
    </>
  );
}

export function WorkflowScene(props: Parameters<typeof WorkflowSceneInner>[0]) {
  return <Shell camZ={7.5}><WorkflowSceneInner {...props} /></Shell>;
}

/* ---------- Engineering environment ---------- */
function Flow({ a, b, speed }: { a: THREE.Vector3; b: THREE.Vector3; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => { const t = (s.clock.elapsedTime * speed) % 1; ref.current?.position.lerpVectors(a, b, t); });
  return <mesh ref={ref}><sphereGeometry args={[0.05, 10, 10]} /><meshBasicMaterial color={CYAN} /></mesh>;
}
function EngineSceneInner({ selected, onSelect }: { selected: string | null; onSelect: (id: string) => void }) {
  const group = useRef<THREE.Group>(null);
  const pos = useMemo(() => Object.fromEntries(ENGINE_PARTS.map((p) => [p.id, new THREE.Vector3(...p.pos)])), []);
  useFrame((s, d) => {
    if (!group.current) return;
    const dt = Math.min(d, 0.05);
    group.current.rotation.y += (s.pointer.x * 0.5 - group.current.rotation.y) * (1 - Math.exp(-2 * dt));
    group.current.rotation.x += (-s.pointer.y * 0.2 - group.current.rotation.x) * (1 - Math.exp(-2 * dt));
  });
  return (
    <>
      <group ref={group} position={[0, 0.6, 0]}>
        {ENGINE_LINKS.map(([a, b], i) => {
          const hot = selected === a || selected === b;
          const pa = pos[a]!, pb = pos[b]!;
          return (
            <group key={i}>
              <Line points={[pa, pb]} color={hot ? CYAN : GREY} lineWidth={hot ? 2.2 : 1} transparent opacity={hot ? 0.95 : 0.3} />
              <Flow a={pa} b={pb} speed={0.25 + (i % 3) * 0.1} />
            </group>
          );
        })}
        {ENGINE_PARTS.map((p) => {
          const col = p.color === "cyan" ? CYAN : p.color === "violet" ? VIOLET : GREY;
          const on = selected === p.id;
          return (
            <Float key={p.id} speed={1.4} rotationIntensity={0.3} floatIntensity={0.3}>
              <group position={p.pos as unknown as [number, number, number]}
                onClick={(e) => { e.stopPropagation(); onSelect(p.id); }}
                onPointerOver={() => { document.body.style.cursor = "pointer"; }}
                onPointerOut={() => { document.body.style.cursor = ""; }}>
                <RoundedBox args={p.id === "core" ? [1.4, 1.4, 1.4] : [1.3, 0.55, 0.9]} radius={0.08} smoothness={4} scale={on ? 1.15 : 1}>
                  <meshPhysicalMaterial color="#121a26" metalness={0.8} roughness={0.2} clearcoat={1} emissive={col} emissiveIntensity={on ? 0.55 : 0.08} />
                </RoundedBox>
                <mesh position={[0, 0, p.id === "core" ? 0.71 : 0.46]}>
                  <planeGeometry args={[p.id === "core" ? 0.9 : 0.9, 0.06]} />
                  <meshBasicMaterial color={col} />
                </mesh>
              </group>
            </Float>
          );
        })}
      </group>
    </>
  );
}

export function EngineScene(props: Parameters<typeof EngineSceneInner>[0]) {
  return <Shell camZ={10}><EngineSceneInner {...props} /></Shell>;
}

/* ---------- Media player object ---------- */
function MediaSceneInner() {
  const g = useRef<THREE.Group>(null);
  const disc = useRef<THREE.Mesh>(null);
  const bar = useRef<THREE.Mesh>(null);
  const eq = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((s, d) => {
    const dt = Math.min(d, 0.05), t = s.clock.elapsedTime;
    if (g.current) {
      g.current.rotation.y += (s.pointer.x * 0.5 - 0.35 - g.current.rotation.y) * (1 - Math.exp(-3 * dt));
      g.current.rotation.x += (-s.pointer.y * 0.25 + 0.1 - g.current.rotation.x) * (1 - Math.exp(-3 * dt));
    }
    if (disc.current) disc.current.rotation.z -= dt * 1.2;
    if (bar.current) { const p = (t * 0.05) % 1; bar.current.scale.x = Math.max(p, 0.001); bar.current.position.x = -1.6 + 1.6 * p; }
    eq.current.forEach((m, i) => { if (m) { const h = 0.15 + Math.abs(Math.sin(t * 3 + i * 0.7)) * 0.75; m.scale.y = h; m.position.y = -0.1 + h * 0.35; } });
  });
  return (
    <>
      <group ref={g}>
        <RoundedBox args={[4, 2.6, 0.24]} radius={0.12} smoothness={5}>
          <meshPhysicalMaterial color="#111722" metalness={0.85} roughness={0.22} clearcoat={1} envMapIntensity={1.5} />
        </RoundedBox>
        <mesh position={[0, 0.25, 0.125]}><planeGeometry args={[3.6, 1.7]} /><meshStandardMaterial color="#05080c" metalness={0.2} roughness={0.1} /></mesh>
        <mesh ref={disc} position={[-1.05, 0.3, 0.14]}>
          <ringGeometry args={[0.12, 0.62, 48]} />
          <meshPhysicalMaterial color="#1a2030" metalness={1} roughness={0.15} iridescence={1} iridescenceIOR={1.6} side={THREE.DoubleSide} />
        </mesh>
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} ref={(m) => { eq.current[i] = m; }} position={[0 + i * 0.12, 0.1, 0.14]}>
            <boxGeometry args={[0.07, 1, 0.02]} />
            <meshBasicMaterial color={i % 4 === 0 ? VIOLET : CYAN} />
          </mesh>
        ))}
        <mesh position={[0, -0.85, 0.14]}><planeGeometry args={[3.2, 0.03]} /><meshBasicMaterial color={GREY} transparent opacity={0.3} /></mesh>
        <mesh ref={bar} position={[-1.6, -0.85, 0.141]}><planeGeometry args={[3.2, 0.035]} /><meshBasicMaterial color={CYAN} /></mesh>
        <mesh position={[0, -1.08, 0.15]} rotation={[0, 0, -Math.PI / 2]}><circleGeometry args={[0.12, 3]} /><meshBasicMaterial color="#F4F7FB" /></mesh>
        {[-0.45, 0.45].map((x) => <mesh key={x} position={[x, -1.08, 0.15]}><circleGeometry args={[0.06, 16]} /><meshBasicMaterial color={GREY} /></mesh>)}
      </group>
      <Dust count={140} radius={7} />
    </>
  );
}
export function MediaScene() {
  return <Shell camZ={7}><MediaSceneInner /></Shell>;
}