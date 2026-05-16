import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = { name: string; pct: number };

export function ProficiencyBar({ name, pct }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!rowRef.current || !fillRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.set(fillRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(headRef.current, { opacity: 0, y: 10 });

      const obj = { v: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rowRef.current!,
          start: "top 85%",
          end: "top 50%",
          scrub: 0.6,
        },
      });

      tl.to(headRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "expo.out" }, 0)
        .to(
          fillRef.current,
          { scaleX: pct / 100, duration: 1.0, ease: "expo.out" },
          0
        )
        .to(
          obj,
          {
            v: pct,
            duration: 1.0,
            ease: "expo.out",
            onUpdate: () => {
              if (numRef.current) numRef.current.textContent = String(Math.round(obj.v)).padStart(2, "0");
            },
          },
          0
        );
    }, rowRef);

    return () => ctx.revert();
  }, [pct]);

  return (
    <div ref={rowRef}>
      <div ref={headRef} className="mb-2 flex items-end justify-between">
        <span className="text-sm text-white/80">{name}</span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-white/55">
          <span ref={numRef} className="tabular text-white">00</span>
          <span className="ml-0.5 text-white/40">%</span>
        </span>
      </div>
      <div className="relative h-[3px] w-full overflow-hidden bg-white/[0.06]">
        {/* Tick marks */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 10%)",
          }}
        />
        <div
          ref={fillRef}
          className="relative h-full w-full"
          style={{
            background:
              "linear-gradient(90deg, var(--red), var(--orange) 55%, var(--gold))",
            boxShadow: "0 0 18px rgba(232,0,45,0.55)",
          }}
        />
      </div>
    </div>
  );
}
