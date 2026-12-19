"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image, RoundedBox, Sparkles, MeshReflectorMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

type Scroll = { get: () => number };

// Real screenshots of shipped projects, shown on a rotating 3D ring of screens
const SHOTS = [
  "/media/school-sahulat-01.jpg",
  "/media/ht-pos-01.jpg",
  "/media/lassi-lab-01.jpg",
  "/media/asfahan-01.jpg",
  "/media/marsh-tech.jpg",
  "/media/school-sahulat-02.jpg",
  "/media/fasco.jpg",
  "/media/school-website.jpg",
  "/media/olx.jpg",
];

const W = 1.9;
const H = W * 0.625;

function Screen({ url, angle, radius }: { url: string; angle: number; radius: number }) {
  const ref = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);

  useFrame(() => {
    if (!ref.current) return;
    const s = hover ? 1.12 : 1;
    ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
  });

  return (
    <group position={[Math.sin(angle) * radius, 0, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <group
        ref={ref}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={() => setHover(false)}
      >
        {/* device bezel */}
        <RoundedBox args={[W + 0.14, H + 0.14, 0.08]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#17181c" metalness={0.8} roughness={0.35} />
        </RoundedBox>
        <Image url={url} scale={[W, H]} position={[0, 0, 0.045]} radius={0.05} toneMapped={false} />
        {/* gold edge glow when hovered */}
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[W + 0.5, H + 0.5]} />
          <meshBasicMaterial color="#e8c47c" transparent opacity={hover ? 0.18 : 0} />
        </mesh>
      </group>
    </group>
  );
}

function Ring({ scroll, mobile }: { scroll: Scroll; mobile: boolean }) {
  const ring = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);
  const radius = 3.3;
  const items = useMemo(() => SHOTS.map((url, i) => ({ url, angle: (i / SHOTS.length) * Math.PI * 2 })), []);

  useFrame((state, delta) => {
    const s = scroll.get();
    if (ring.current) ring.current.rotation.y += delta * 0.12;
    if (tilt.current) {
      // pointer tilts the ring, scroll lifts and spins it away
      tilt.current.rotation.x = THREE.MathUtils.lerp(tilt.current.rotation.x, -state.pointer.y * 0.12 + s * 0.5, 0.06);
      tilt.current.rotation.z = THREE.MathUtils.lerp(tilt.current.rotation.z, state.pointer.x * 0.05, 0.06);
      tilt.current.position.y = THREE.MathUtils.lerp(tilt.current.position.y, (mobile ? 2.7 : 0.5) + s * 2.5, 0.08);
    }
  });

  return (
    <group ref={tilt} position={mobile ? [0, 2.7, -1.5] : [2.6, 0.5, 0]} scale={mobile ? 0.62 : 1.05}>
      <group ref={ring}>
        {items.map((it) => (
          <Screen key={it.url} url={it.url} angle={it.angle} radius={radius} />
        ))}
      </group>
      {/* small glowing gold core in the middle of the ring */}
      <Float speed={2} floatIntensity={0.6}>
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshBasicMaterial color="#ffd38a" toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.55, 0.012, 16, 96]} />
          <meshBasicMaterial color="#e8c47c" toneMapped={false} />
        </mesh>
      </Float>
      <pointLight position={[0, 0, 0]} intensity={18} distance={8} color="#ffd38a" />
    </group>
  );
}

/** Camera looks slightly down on the ring and follows the pointer a little. */
function CameraRig({ mobile }: { mobile: boolean }) {
  const target = useMemo(() => new THREE.Vector3(mobile ? 0 : 1.6, mobile ? 0.3 : 0.2, 0), [mobile]);
  useFrame(({ camera, pointer }) => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 1.2, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 2.4 + pointer.y * 0.8, 0.04);
    camera.lookAt(target);
  });
  return null;
}

export default function HeroScene({ scroll, mobile }: { scroll: Scroll; mobile: boolean }) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.75]}
      camera={{ position: [0, 2.4, 12.5], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#0b0c0e"]} />
      <fog attach="fog" args={["#0b0c0e", 11, 20]} />
      <CameraRig mobile={mobile} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={1.2} color="#fff3dc" />
      <Suspense fallback={null}>
        <Ring scroll={scroll} mobile={mobile} />
      </Suspense>
      <Sparkles count={mobile ? 50 : 110} scale={[14, 6, 8]} size={2} speed={0.3} color="#e8c47c" opacity={0.6} />
      {!mobile && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]}>
          <planeGeometry args={[40, 40]} />
          <MeshReflectorMaterial
            blur={[300, 80]}
            resolution={512}
            mixBlur={1}
            mixStrength={1.2}
            roughness={1}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0e0f12"
            metalness={0.6}
            mirror={0.6}
          />
        </mesh>
      )}
    </Canvas>
  );
}
