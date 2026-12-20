"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function Island() {
  const g = useRef<THREE.Group>(null);
  const cubes = useMemo(() => {
    const out: { p: [number, number, number]; c: string; s: number }[] = [];
    for (let x = -3; x <= 3; x++)
      for (let z = -3; z <= 3; z++) {
        const d = Math.hypot(x, z);
        if (d > 3.4) continue;
        const h = Math.max(0, Math.round(2.2 - d * 0.55 + Math.sin(x * 1.7 + z) * 0.6));
        for (let y = 0; y <= h; y++) out.push({ p: [x, y, z], c: y === h ? (h > 1 ? "#e8d8a8" : "#4caf6a") : "#8a6a4a", s: 0.94 });
      }
    out.push({ p: [1, 4, -1], c: "#f59e0b", s: 0.6 }, { p: [-2, 3, 1], c: "#7c3aed", s: 0.6 });
    return out;
  }, []);
  useFrame((st, dt) => {
    if (!g.current) return;
    g.current.rotation.y += dt * 0.25;
    g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, st.pointer.y * 0.25, 0.05);
    g.current.position.y = Math.sin(st.clock.elapsedTime) * 0.15 - 1;
  });
  return (
    <group ref={g}>
      {cubes.map((c, i) => (
        <RoundedBox key={i} args={[c.s, c.s, c.s]} radius={0.06} smoothness={2} position={c.p} castShadow receiveShadow>
          <meshStandardMaterial color={c.c} roughness={0.6} />
        </RoundedBox>
      ))}
    </group>
  );
}

export default function CubeScene() {
  return (
    <Canvas shadows dpr={[1, 1.75]} camera={{ position: [9, 7, 9], fov: 38 }} style={{ background: "linear-gradient(#bfe3ff,#eaf6ff)" }}>
      <hemisphereLight args={["#ffffff", "#9fc5a5", 1]} />
      <directionalLight position={[6, 10, 4]} intensity={1.8} castShadow shadow-mapSize={[1024, 1024]} />
      <Island />
    </Canvas>
  );
}
