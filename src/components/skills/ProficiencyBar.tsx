import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type Props = { name: string; pct: number };

export function ProficiencyBar({ name, pct }: Props) {
  const rowRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    // Critical Initialization: Replaced scaleX configuration with absolute width management
    gsap.set(fillRef.current, { width: "0%" });
    gsap.set(headRef.current, { opacity: 0, y: 5 });

    const obj = { v: 0 };
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: rowRef.current!,
        start: "top 90%",
        end: "top 60%",
        scrub: 0.8, // Smoother scrub
      },
    });

    tl.to(headRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0)
      // Critical Adjustment: Animating the width property maintains exact geometric border-radius curves
      .to(fillRef.current, { width: `${pct}%`, duration: 1.2, ease: "power3.out" }, 0)
      .to(
        obj,
        {
          v: pct,
          duration: 1.2,
          ease: "power3.out",
          onUpdate: () => {
            if (numRef.current)
              numRef.current.textContent = String(Math.round(obj.v)).padStart(2, "0");
          },
        },
        0,
      );
  }, { scope: rowRef, dependencies: [pct] });

  return (
    <div ref={rowRef} className="group">
      <div ref={headRef} className="mb-3 flex items-baseline justify-between">
        <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-white/50 transition-colors duration-500 group-hover:text-white/80">{name}</span>
        <span className="font-mono text-[12px] text-white/40">
          <span ref={numRef} className="text-white/80">00</span>%
        </span>
      </div>
      <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/[0.04]">
        <div
          ref={fillRef}
          className="relative h-full w-full rounded-full"
          style={{
            // Using your exact palette, but applied smoothly without ticks
            background: "linear-gradient(90deg, var(--red), var(--orange) 70%, var(--gold))",
            boxShadow: "0 0 12px rgba(255,107,53,0.2)",
          }}
        />
      </div>
    </div>
  );
}