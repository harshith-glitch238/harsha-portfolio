import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const HeroScene = lazy(() => import("./HeroScene").then((m) => ({ default: m.HeroScene })));
import { HeroCopy } from "./HeroCopy";
import { HeroMarquee } from "./HeroMarquee";
import { HeroMeta } from "./HeroMeta";

type Props = { startKey: number };

export function Hero({ startKey }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const sceneWrapRef = useRef<HTMLDivElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Slow pulsing glow
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          opacity: 0.45,
          scale: 1.04,
          duration: 4.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }
      ScrollTrigger.create({
        trigger: rootRef.current!,
        start: "top top",
        end: "+=80%",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (copyWrapRef.current) {
            gsap.set(copyWrapRef.current, {
              yPercent: -p * 16,
              opacity: 1 - p * 0.75,
              filter: `blur(${p * 4}px)`,
            });
          }
          if (sceneWrapRef.current) {
            gsap.set(sceneWrapRef.current, {
              yPercent: p * 8,
              scale: 1 + p * 0.025,
              opacity: 1 - p * 0.35,
            });
          }
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, [startKey]);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative min-h-screen overflow-hidden bg-zinc-950"
      style={{
        background: "radial-gradient(120% 80% at 50% 30%, #0d0005 0%, #06060c 55%, #000408 100%)",
      }}
    >
      {/* Ambient radial light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_45%)]" />

      {/* Ambient radial balance light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,80,40,0.08),transparent_48%)]" />

      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-soft-light bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* 1. Subtle technical grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,0,45,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(232,0,45,0.7) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)",
        }}
      />

      {/* 2. Animated radial glow behind name */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[70vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 opacity-25"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(193,18,31,0.32) 55%, rgba(232,93,4,0.16) 35%, rgba(255,186,8,0.04) 55%, transparent 75%)",
          filter: "blur(70px)",
        }}
      />

      {/* 3. Three.js scene */}
      <div ref={sceneWrapRef} className="absolute inset-0 z-[2]">
        {mounted && (
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        )}
      </div>

      {/* 4. Top + bottom fades */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-[3] h-40"
        style={{ background: "linear-gradient(180deg, rgba(6,6,12,0.95), transparent)" }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-[3] h-56"
        style={{ background: "linear-gradient(180deg, transparent, rgba(0,4,8,0.95))" }}
      />

      {/* 5. Edge vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      {/* 6. Hero copy */}
      <div ref={copyWrapRef} className="relative z-[4] w-full">
        <HeroCopy startKey={startKey} />
      </div>

      {/* 7. Side telemetry rails */}
      <SideRail side="left" />
      <SideRail side="right" />

      <HeroMeta />
      <HeroMarquee />
    </section>
  );
}

function SideRail({ side }: { side: "left" | "right" }) {
  const pos = side === "left" ? "left-4 lg:left-6" : "right-4 lg:right-6";
  const align = "items-center";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-1/2 z-[3] hidden -translate-y-1/2 flex-col gap-3 md:flex ${pos} ${align}`}
    >
      <span className="font-mono text-[9px] tracking-[0.4em] text-white/30">
        {side === "left" ? "HG · CSE" : "LIVE · PORTFOLIO"}
      </span>
      <span className="h-24 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <span className="inline-block size-1 animate-breathe rounded-full bg-[color:var(--red)]" />
      <span className="h-24 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <span className="font-mono text-[9px] tracking-[0.4em] text-white/30">
        {side === "left" ? "EST · 2026" : "v2.6.0"}
      </span>
    </div>
  );
}
