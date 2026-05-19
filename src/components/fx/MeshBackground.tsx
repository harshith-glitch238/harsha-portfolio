import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Animated mesh-gradient background. Three blurred radial blobs drift in
 * counter-phase on a low-frequency sine wave to suggest depth-of-field.
 * Sits behind AmbientGlow and never intercepts pointer events.
 */
export function MeshBackground() {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mk = (el: HTMLDivElement | null, x: number, y: number, d: number) => {
        if (!el) return;
        gsap.to(el, {
          xPercent: x,
          yPercent: y,
          duration: d,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      };
      mk(a.current, 8, -6, 14);
      mk(b.current, -10, 8, 18);
      mk(c.current, 6, 10, 22);
    });
    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ filter: "saturate(1.05)" }}
    >
      <div
        ref={a}
        className="absolute top-[-20%] left-[-10%] size-[70vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(232,0,45,0.28), transparent 60%)",
          filter: "blur(80px)",
        }}
      />
      <div
        ref={b}
        className="absolute bottom-[-25%] right-[-15%] size-[65vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 60% 60%, rgba(255,107,53,0.22), transparent 65%)",
          filter: "blur(90px)",
        }}
      />
      <div
        ref={c}
        className="absolute top-[40%] left-[30%] size-[45vmax] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,215,0,0.10), transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      {/* faint grid for editorial structure */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}