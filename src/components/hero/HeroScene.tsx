import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
// 1. Import only the specific constants and classes we actually use
import { AdditiveBlending, BackSide, CanvasTexture } from "three";
// 2. Import types separately (types are stripped during the build and take up 0 KB)
import type { Mesh, Points, PointLight } from "three";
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
    const k = Math.min(1, dt * 0.55);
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
  const mesh = useRef<Mesh>(null!);
  useFrame((_, dt) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += dt * 0.035;
    mesh.current.rotation.x += dt * 0.012;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1.7, 1]} />
      <meshBasicMaterial
        color={"#ff1744"}
        wireframe
        transparent
        opacity={0.18}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function Core() {
  const mesh = useRef<Mesh>(null!);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    const s = 1 + Math.sin(t * 1.4) * 0.035;
    mesh.current.scale.setScalar(s);
  });
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.26, 32, 32]} />
      <meshBasicMaterial
        color={"#ff7a2f"}
        transparent
        opacity={0.54}
        blending={AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function CoreGlow() {
  const glow = useRef<Mesh>(null!);
  useFrame((state) => {
    if (!glow.current) return;
    const t = state.clock.elapsedTime;
    const scale = 1.9 + Math.sin(t * 1.8) * 0.03;
    glow.current.scale.setScalar(scale);
  });
  return (
    <mesh scale={1.6} ref={glow} renderOrder={0}>
      <sphereGeometry args={[0.42, 32, 32]} />
      <meshBasicMaterial
        color={"#ff9a4d"}
        transparent
        opacity={0.09}
        blending={AdditiveBlending}
        depthWrite={false}
        side={BackSide}
        toneMapped={false}
      />
    </mesh>
  );
}

function OrbitalRing({ radius = 2.4, tilt = 0.6, color = "#ffd700", speed = 0.25 }) {
  const ref = useRef<Mesh>(null!);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={[tilt, 0, 0]}>
      <torusGeometry args={[radius, 0.008, 16, 220]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.08}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}

function Particles({ count = 800 }: { count?: number }) {
  const ref = useRef<Points>(null!);
  const circleTexture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, size, size);
      const gradient = ctx.createRadialGradient(
        size / 2,
        size / 2,
        0,
        size / 2,
        size / 2,
        size / 2,
      );
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.55, "rgba(255,255,255,0.75)");
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size);
    }
    return new CanvasTexture(canvas);
  }, []);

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
    })(),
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
        map={circleTexture}
        size={0.045}
        color={"#ffcc66"}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        alphaTest={0.01}
      />
    </points>
  );
}

function CinematicLights() {
  const a = useRef<PointLight>(null!);
  const b = useRef<PointLight>(null!);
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
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: "100px",
    });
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
        <fog attach="fog" args={["#050505", 4.5, 9]} />
        <CinematicLights />
        <CameraRig />
        <CoreGlow />
        <Core />
        <Icosahedron />
        <OrbitalRing radius={3.15} tilt={-0.52} color="#ff8a3d" speed={-0.025} />
        <OrbitalRing radius={2.7} tilt={-0.52} color="#ffd700" speed={-0.04} />
        <Particles count={particleCount} />
      </Canvas>
    </div>
  );
}
