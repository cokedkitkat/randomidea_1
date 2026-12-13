"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Physics, RigidBody, BallCollider, CuboidCollider, type RapierRigidBody } from "@react-three/rapier";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { orbColors } from "../../lib/companions";

/** Pulls a colour a little toward soft grey so the balls feel satin, not candy. */
const soft = (c: string) => (c === "#09090B" ? c : "#" + new THREE.Color(c).lerp(new THREE.Color("#cfd2e2"), 0.2).getHexString());

const COUNT = 46;

function Pit({ drop }: { drop: boolean }) {
  const { viewport, gl, size } = useThree();
  const k = size.width < 700 ? 0.62 : 1;
  const geometry = useMemo(() => new THREE.SphereGeometry(1, 40, 40), []);
  const bodies = useRef<(RapierRigidBody | null)[]>([]);
  const cursor = useRef<RapierRigidBody>(null);
  const pointer = useRef({ x: 999, y: 999 });
  const dropped = useRef(false);
  const w = viewport.width;
  const h = viewport.height;

  const balls = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const r = 0.42 + ((i * 37) % 10) / 10 * 0.5;
        return { r, color: i % 7 === 6 ? "#09090B" : orbColors[i % orbColors.length], x: ((i * 53) % 100) / 100 - 0.5, delay: i * 0.05 };
      }),
    [],
  );

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      const inside = e.clientY >= rect.top && e.clientY <= rect.bottom;
      pointer.current = inside
        ? { x: ((e.clientX - rect.left) / rect.width - 0.5) * w, y: -((e.clientY - rect.top) / rect.height - 0.5) * h }
        : { x: 999, y: 999 };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [gl, w, h]);

  useFrame((state) => {
    cursor.current?.setNextKinematicTranslation({ x: pointer.current.x, y: pointer.current.y, z: 0 });
    if (drop && !dropped.current) {
      dropped.current = true;
      const t0 = state.clock.elapsedTime;
      balls.forEach((b, i) => {
        setTimeout(() => {
          bodies.current[i]?.setTranslation({ x: b.x * w * 0.9, y: h / 2 + 1 + b.r * k, z: 0 }, true);
          bodies.current[i]?.setLinvel({ x: (Math.random() - 0.5) * 3, y: -2, z: 0 }, true);
        }, b.delay * 1000);
      });
      void t0;
    }
  });

  return (
    <>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider args={[w, 0.5, 2]} position={[0, -h / 2 - 0.5, 0]} />
        <CuboidCollider args={[0.5, h * 2, 2]} position={[-w / 2 - 0.5, 0, 0]} />
        <CuboidCollider args={[0.5, h * 2, 2]} position={[w / 2 + 0.5, 0, 0]} />
      </RigidBody>
      <RigidBody ref={cursor} type="kinematicPosition" colliders={false} position={[999, 999, 0]}>
        <BallCollider args={[1.1]} />
      </RigidBody>
      {balls.map((b, i) => (
        <RigidBody
          key={i}
          ref={(r) => {
            bodies.current[i] = r;
          }}
          colliders={false}
          position={[0, h * 3, 0]}
          enabledTranslations={[true, true, false]}
          linearDamping={0.15}
          angularDamping={0.5}
          ccd
        >
          <BallCollider args={[b.r * k]} restitution={0.45} friction={0.3} />
          <mesh geometry={geometry} scale={b.r * k}>
            <meshPhysicalMaterial color={soft(b.color)} roughness={0.46} clearcoat={0.3} clearcoatRoughness={0.4} envMapIntensity={0.75} />
          </mesh>
        </RigidBody>
      ))}
    </>
  );
}

export default function PitScene({ drop, active }: { drop: boolean; active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 16], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[6, 9, 8]} intensity={2.2} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={5} position={[0, 6, -6]} scale={[14, 3, 1]} />
          <Lightformer form="rect" intensity={2.5} position={[-8, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 6, 1]} color="#ffd9ec" />
        </Environment>
        <Physics gravity={[0, -22, 0]}>
          <Pit drop={drop} />
        </Physics>
      </Suspense>
    </Canvas>
  );
}
