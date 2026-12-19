"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

type Props = { scroll: { get: () => number } };

/** Central morphing core + wireframe shell. */
function Core({ scroll }: Props) {
  const shell = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const s = scroll.get();
    if (shell.current) {
      shell.current.rotation.x += delta * 0.12;
      shell.current.rotation.y += delta * 0.18;
    }
    if (core.current) core.current.rotation.y -= delta * 0.25;
    if (group.current) {
      // scroll pushes the whole thing up, back and spins it
      group.current.position.y = s * 2.2;
      group.current.position.z = -s * 3;
      group.current.rotation.z = s * 1.2;
    }
    // pointer parallax on the camera
    const { pointer, camera } = state;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.9, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.6, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh ref={core} scale={1.25}>
          <icosahedronGeometry args={[1, 24]} />
          <MeshDistortMaterial
            color="#e8c47c"
            emissive="#3b2a5c"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.9}
            distort={0.38}
            speed={2.2}
          />
        </mesh>
        <mesh ref={shell} scale={2.05}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>
    </group>
  );
}

/** Ring of floating "code blocks" orbiting the core. */
function OrbitBlocks({ count, scroll }: { count: number } & Props) {
  const ref = useRef<THREE.Group>(null);
  const blocks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2;
        const r = 3.1 + (i % 3) * 0.35;
        return {
          pos: [Math.cos(a) * r, Math.sin(i * 1.7) * 0.6, Math.sin(a) * r] as [number, number, number],
          size: 0.18 + ((i * 37) % 10) / 45,
          color: ["#e8c47c", "#a78bfa", "#22d3ee", "#f472b6"][i % 4],
        };
      }),
    [count]
  );

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * (0.15 + scroll.get() * 0.6);
    ref.current.rotation.x = 0.35 + scroll.get() * 0.4;
  });

  return (
    <group ref={ref}>
      {blocks.map((b, i) => (
        <Float key={i} speed={2 + (i % 3)} floatIntensity={0.8} rotationIntensity={2}>
          <RoundedBox args={[b.size, b.size, b.size]} radius={0.03} position={b.pos}>
            <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={0.6} roughness={0.3} metalness={0.4} />
          </RoundedBox>
        </Float>
      ))}
    </group>
  );
}

export default function HeroScene({ scroll, mobile }: Props & { mobile: boolean }) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0, mobile ? 10 : 7], fov: 45 }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#ffe9c2" />
      <pointLight position={[-5, -2, 2]} intensity={30} color="#a78bfa" />
      <pointLight position={[4, -3, -2]} intensity={20} color="#22d3ee" />
      <Core scroll={scroll} />
      <OrbitBlocks count={mobile ? 10 : 18} scroll={scroll} />
      <Sparkles count={mobile ? 60 : 140} scale={[12, 8, 6]} size={2.2} speed={0.4} color="#e8c47c" opacity={0.7} />
      {/* Studio lighting built in code, so nothing is downloaded at runtime */}
      <Environment resolution={256}>
        <Lightformer intensity={2} position={[0, 4, -6]} scale={[10, 3, 1]} color="#ffe9c2" />
        <Lightformer intensity={1.5} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color="#a78bfa" />
        <Lightformer intensity={1.5} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#22d3ee" />
      </Environment>
    </Canvas>
  );
}
