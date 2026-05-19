import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function CameraRig() {
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth - 0.5) * 0.8;
      target.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const k = Math.min(1, dt * 1.6);
    current.current.x += (target.current.x - current.current.x) * k;
    current.current.y += (target.current.y - current.current.y) * k;
    const t = state.clock.elapsedTime;
    camera.position.x = current.current.x * 0.6 + Math.sin(t * 0.15) * 0.08;
    camera.position.y = current.current.y * 0.5 + Math.cos(t * 0.18) * 0.06;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Icosahedron() {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += dt * 0.1;
    mesh.current.rotation.x += dt * 0.04;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.7, 1]} />
      <meshBasicMaterial color={"#e8002d"} wireframe transparent opacity={0.55} />
    </mesh>
  );
}

function Core() {
  const mesh = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const s = 1 + Math.sin(t * 1.4) * 0.04;
    mesh.current.scale.setScalar(s);
  });
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.55, 48, 48]} />
      <meshStandardMaterial
        color={"#ff6b35"}
        emissive={"#ff6b35"}
        emissiveIntensity={1.4}
        roughness={0.2}
        metalness={0.6}
      />
    </mesh>
  );
}

function OrbitalRing({ radius = 2.4, tilt = 0.6, color = "#ffd700", speed = 0.25 }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.005, 16, 200]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

function Particles({ count = 700 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useRef<Float32Array>(
    (() => {
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = 3 + Math.random() * 5;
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
    if (ref.current) {
      ref.current.rotation.y += dt * 0.025;
      ref.current.rotation.x += dt * 0.008;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions.current, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.014}
        color={"#ffd700"}
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function CinematicLights() {
  const a = useRef<THREE.PointLight>(null!);
  const b = useRef<THREE.PointLight>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (a.current) {
      a.current.position.x = Math.sin(t * 0.4) * 5;
      a.current.position.z = Math.cos(t * 0.4) * 5;
    }
    if (b.current) {
      b.current.position.x = Math.cos(t * 0.3) * 5;
      b.current.position.z = Math.sin(t * 0.3) * 5;
    }
  });
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight ref={a} position={[5, 3, 5]} intensity={2.2} color={"#ff6b35"} />
      <pointLight ref={b} position={[-5, -2, -5]} intensity={1.6} color={"#e8002d"} />
      <pointLight position={[0, 4, 2]} intensity={0.6} color={"#ffd700"} />
    </>
  );
}

export function HeroScene() {
  const [enabled, setEnabled] = useState(false);
  const [particleCount, setParticleCount] = useState(700);
  const [visible, setVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    setEnabled(!reduce);
    setParticleCount(small ? 250 : 700);
  }, []);

  // Pause the canvas render loop when the hero scrolls off-screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!enabled) {
    return (
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 50%, rgba(232,0,45,0.35), transparent 70%), radial-gradient(40% 40% at 30% 70%, rgba(255,215,0,0.18), transparent 70%)",
        }}
      />
    );
  }

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? "always" : "never"}
        className="!absolute inset-0"
      >
        <CinematicLights />
        <CameraRig />
        <Core />
        <Icosahedron />
        <OrbitalRing radius={2.3} tilt={0.7} color="#ffd700" speed={0.22} />
        <OrbitalRing radius={2.7} tilt={-0.4} color="#ff6b35" speed={-0.16} />
        <Particles count={particleCount} />
      </Canvas>
    </div>
  );
}
