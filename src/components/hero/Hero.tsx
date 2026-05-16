import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroScene } from "./HeroScene";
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
          opacity: 0.85,
          scale: 1.08,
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
              yPercent: -p * 28,
              opacity: 1 - p * 0.9,
              filter: `blur(${p * 8}px)`,
            });
          }
          if (sceneWrapRef.current) {
            gsap.set(sceneWrapRef.current, {
              yPercent: p * 14,
              scale: 1 + p * 0.06,
              opacity: 1 - p * 0.55,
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
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 30%, #0d0005 0%, #06060c 55%, #000408 100%)",
      }}
    >
      {/* 1. Subtle technical grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,0,45,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(232,0,45,0.7) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 80%)",
        }}
      />

      {/* 2. Animated radial glow behind name */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[80vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(232,0,45,0.55) 0%, rgba(255,107,53,0.28) 35%, rgba(255,215,0,0.10) 55%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />

      {/* 3. Three.js scene */}
      <div ref={sceneWrapRef} className="absolute inset-0 z-[2]">
        {mounted && <HeroScene />}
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
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)",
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
  const align = side === "left" ? "items-start" : "items-end";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-1/2 z-[3] hidden -translate-y-1/2 flex-col gap-3 md:flex ${pos} ${align}`}
    >
      <span className="font-mono text-[9px] tracking-[0.4em] text-white/30">
        {side === "left" ? "SECTOR · 01" : "TELEMETRY · LIVE"}
      </span>
      <span className="h-24 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <span className="inline-block size-1 animate-breathe rounded-full bg-[color:var(--red)]" />
      <span className="h-24 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      <span className="font-mono text-[9px] tracking-[0.4em] text-white/30">
        {side === "left" ? "HG · 26" : "v2.6.0"}
      </span>
    </div>
  );
}
