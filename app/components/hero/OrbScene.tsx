"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial, RoundedBox } from "@react-three/drei";
import { Physics, RigidBody, BallCollider, CapsuleCollider, CuboidCollider, type RapierRigidBody } from "@react-three/rapier";
import * as THREE from "three";
import { orbColors } from "../../lib/companions";

/** Pulls a colour a little toward soft grey so the balls feel satin, not candy. */
const soft = (c: string) => (c === "#09090B" ? c : "#" + new THREE.Color(c).lerp(new THREE.Color("#cfd2e2"), 0.2).getHexString());

const COUNT = 26;
const GLASS = ["torus", "capsule", "box"] as const;
type Kind = "ball" | (typeof GLASS)[number];

/** Same random numbers every time, so the scene looks the same on every visit. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 9, 8]} intensity={2.3} />
      <directionalLight position={[-8, -2, 5]} intensity={0.8} color="#bcc8ff" />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={5} position={[0, 6, -6]} scale={[14, 3, 1]} />
        <Lightformer form="rect" intensity={2.5} position={[-8, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 6, 1]} color="#ffd9ec" />
        <Lightformer form="rect" intensity={2.5} position={[8, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 6, 1]} color="#cfe0ff" />
      </Environment>
    </>
  );
}

function Orbs({ go }: { go: boolean }) {
  const { viewport, size, gl } = useThree();
  const geometry = useMemo(() => new THREE.SphereGeometry(1, 56, 56), []);
  const bodies = useRef<(RapierRigidBody | null)[]>([]);
  const core = useRef<RapierRigidBody>(null);
  const cursor = useRef<RapierRigidBody>(null);
  const pointer = useRef({ x: 0, y: 0, seen: false });
  const smooth = useRef({ x: 999, y: 999 });
  const goAt = useRef<number | null>(null);

  const orbs = useMemo(() => {
    const r = rng(11);
    const balls = Array.from({ length: COUNT }, (_, i) => ({
      kind: "ball" as Kind,
      radius: 0.4 + r() * 0.5,
      color: orbColors[i % orbColors.length],
      angle: r() * Math.PI * 2,
      delay: r() * 1.1,
      seed: r() * 100,
    }));
    const glass = GLASS.map((kind, i) => ({
      kind: kind as Kind,
      radius: kind === "box" ? 0.85 : 1,
      color: "#ffffff",
      angle: r() * Math.PI * 2,
      delay: 0.2 + i * 0.3,
      seed: r() * 100,
    }));
    return [...balls, ...glass];
  }, []);

  const k = size.width / size.height > 0.9 ? 1 : 0.62; // smaller balls on phones
  const parkRadius = Math.hypot(viewport.width, viewport.height) * 0.85;

  // Mouse position, converted to the scene's units, plus "click to scatter".
  useEffect(() => {
    const el = gl.domElement;
    const toNdc = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
        inside: e.clientY >= rect.top && e.clientY <= rect.bottom,
      };
    };
    const move = (e: PointerEvent) => {
      const p = toNdc(e);
      pointer.current = { x: p.x, y: p.y, seen: p.inside };
    };
    const down = (e: PointerEvent) => {
      const p = toNdc(e);
      if (!p.inside) return;
      const px = (p.x * viewport.width) / 2;
      const py = (p.y * viewport.height) / 2;
      bodies.current.forEach((b) => {
        if (!b) return;
        const t = b.translation();
        const dx = t.x - px;
        const dy = t.y - py;
        const d = Math.hypot(dx, dy) || 1;
        if (d > 6) return;
        const k = (1 - d / 6) * 9 * b.mass();
        b.applyImpulse({ x: (dx / d) * k, y: (dy / d) * k, z: 0 }, true);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
    };
  }, [gl, viewport.width, viewport.height]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const t = state.clock.elapsedTime;
    const w = viewport.width;
    const h = viewport.height;
    const wide = size.width / size.height > 0.9;
    const cx = wide ? w * 0.2 : 0;
    const cy = wide ? h * 0.07 : h * 0.2;

    if (go && goAt.current === null) goAt.current = t;

    // The black ball in the middle is "you".
    const px = (pointer.current.x * w) / 2;
    const py = (pointer.current.y * h) / 2;
    core.current?.setNextKinematicTranslation({
      x: cx + Math.sin(t * 0.6) * 0.12 + (pointer.current.seen ? px * 0.015 : 0),
      y: cy + Math.cos(t * 0.5) * 0.12,
      z: 0,
    });

    // The cursor is a hidden ball that shoves the others out of the way.
    const tx = pointer.current.seen ? px : 999;
    const ty = pointer.current.seen ? py : 999;
    smooth.current.x += (tx - smooth.current.x) * Math.min(dt * 18, 1);
    smooth.current.y += (ty - smooth.current.y) * Math.min(dt * 18, 1);
    cursor.current?.setNextKinematicTranslation({ x: smooth.current.x, y: smooth.current.y, z: 0 });

    if (goAt.current === null) return;
    const local = t - goAt.current;

    orbs.forEach((o, i) => {
      const b = bodies.current[i];
      if (!b) return;
      const l = local - o.delay;
      if (l < 0) return;
      const p = b.translation();
      const dx = cx - p.x;
      const dy = cy - p.y;
      const d = Math.hypot(dx, dy) || 1;
      const pull = Math.min(d * 2.6, 26) * Math.min(l * 2, 1);
      const swirl = 1.2 * Math.min(l / 2, 1);
      const ax = (dx / d) * pull + (-dy / d) * swirl + Math.sin(t * 0.7 + o.seed) * 0.4;
      const ay = (dy / d) * pull + (dx / d) * swirl + Math.cos(t * 0.6 + o.seed) * 0.4;
      const m = b.mass();
      b.applyImpulse({ x: ax * dt * m, y: ay * dt * m, z: 0 }, true);
    });
  });

  return (
    <>
      <RigidBody ref={core} type="kinematicPosition" colliders={false} position={[0, 0, 0]}>
        <BallCollider args={[1.35 * k]} />
        <mesh geometry={geometry} scale={1.35 * k}>
          <meshPhysicalMaterial color="#0a0a0d" roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.2} />
        </mesh>
      </RigidBody>

      <RigidBody ref={cursor} type="kinematicPosition" colliders={false} position={[999, 999, 0]}>
        <BallCollider args={[0.95]} />
      </RigidBody>

      {orbs.map((o, i) => (
        <RigidBody
          key={i}
          ref={(b) => {
            bodies.current[i] = b;
          }}
          colliders={false}
          rotation={o.kind === "ball" ? [0, 0, 0] : [0.5 + i * 0.3, 0.4, 0.3 + i]}
          position={[Math.cos(o.angle) * parkRadius, Math.sin(o.angle) * parkRadius, 0]}
          linearDamping={1.5}
          angularDamping={0.6}
          enabledTranslations={[true, true, false]}
          ccd
        >
          {o.kind === "ball" ? (
            <>
              <BallCollider args={[o.radius * k]} restitution={0.55} friction={0.2} />
              <mesh geometry={geometry} scale={o.radius * k}>
                <meshPhysicalMaterial color={soft(o.color)} roughness={0.46} clearcoat={0.3} clearcoatRoughness={0.4} envMapIntensity={0.75} />
              </mesh>
            </>
          ) : (
            <>
              {o.kind === "torus" && <BallCollider args={[1.1 * o.radius * k]} restitution={0.5} />}
              {o.kind === "capsule" && <CapsuleCollider args={[0.45 * o.radius * k, 0.38 * o.radius * k]} restitution={0.5} />}
              {o.kind === "box" && <CuboidCollider args={[0.6 * o.radius * k, 0.6 * o.radius * k, 0.6 * o.radius * k]} restitution={0.5} />}
            <mesh scale={o.radius * k}>
              {o.kind === "torus" && <torusGeometry args={[0.8, 0.34, 24, 48]} />}
              {o.kind === "capsule" && <capsuleGeometry args={[0.38, 0.9, 8, 24]} />}
              {o.kind === "box" && <RoundedBox args={[1.2, 1.2, 1.2]} radius={0.3} smoothness={5} />}
              <MeshTransmissionMaterial
                samples={4}
                resolution={256}
                thickness={0.8}
                roughness={0.06}
                ior={1.25}
                chromaticAberration={0.06}
                anisotropicBlur={0.1}
                distortion={0.15}
                distortionScale={0.4}
                temporalDistortion={0.05}
                background={new THREE.Color("#ECEDF4")}
                color="#f3f4ff"
              />
            </mesh>
            </>
          )}
        </RigidBody>
      ))}
    </>
  );
}

export default function OrbScene({ go, active }: { go: boolean; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 16], fov: 35, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Suspense fallback={null}>
        <Lights />
        <Physics gravity={[0, 0, 0]}>
          <Orbs go={go} />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
