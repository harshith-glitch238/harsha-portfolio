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
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current!,
        start: "top top",
        end: "+=80%",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (copyWrapRef.current) {
            gsap.set(copyWrapRef.current, {
              yPercent: -p * 30,
              opacity: 1 - p * 0.9,
              filter: `blur(${p * 8}px)`,
            });
          }
          if (sceneWrapRef.current) {
            gsap.set(sceneWrapRef.current, {
              yPercent: p * 15,
              scale: 1 + p * 0.05,
              opacity: 1 - p * 0.6,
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
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0d0005 0%, #06060c 70%, #06060c 100%)",
      }}
    >
      <div ref={sceneWrapRef} className="absolute inset-0 z-[1]" style={{ opacity: 0.95 }}>
        {mounted && <HeroScene />}
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 top-0 z-[2] h-32"
        style={{ background: "linear-gradient(180deg, rgba(6,6,12,0.85), transparent)" }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 z-[2] h-48"
        style={{ background: "linear-gradient(180deg, transparent, rgba(6,6,12,0.95))" }}
      />

      <div ref={copyWrapRef} className="relative z-[3] w-full pt-28">
        <HeroCopy startKey={startKey} />
      </div>

      <HeroMeta />
      <HeroMarquee />
    </section>
  );
}