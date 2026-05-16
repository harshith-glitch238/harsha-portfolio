import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Blob() {
  const mesh = useRef<THREE.Mesh>(null!);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.6;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, dt) => {
    if (!mesh.current) return;
    current.current.x += (target.current.x - current.current.x) * Math.min(1, dt * 2);
    current.current.y += (target.current.y - current.current.y) * Math.min(1, dt * 2);
    mesh.current.rotation.y += dt * 0.12 + current.current.x * dt;
    mesh.current.rotation.x = current.current.y * 0.6;
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.5, 12]} />
      <meshStandardMaterial
        color={new THREE.Color("#e8002d")}
        emissive={new THREE.Color("#ff6b35")}
        emissiveIntensity={0.35}
        roughness={0.25}
        metalness={0.7}
        wireframe
      />
    </mesh>
  );
}

function Particles({ count = 600 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useRef<Float32Array>(
    (() => {
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 3 + Math.random() * 4;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        arr[i * 3 + 2] = r * Math.cos(phi);
      }
      return arr;
    })()
  );

  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions.current, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.015}
        color={"#ffd700"}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function HeroScene() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    setEnabled(!reduce && !small);
  }, []);

  if (!enabled) {
    return (
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 50%, rgba(232,0,45,0.35), transparent 70%), radial-gradient(40% 40% at 30% 70%, rgba(255,215,0,0.18), transparent 70%)",
        }}
      />
    );
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={2.2} color={"#ff6b35"} />
      <pointLight position={[-5, -3, -5]} intensity={1.5} color={"#e8002d"} />
      <Blob />
      <Particles />
    </Canvas>
  );
}
