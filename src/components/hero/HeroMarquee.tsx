import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const STACK = ["PYTHON", "C", "C++", "JAVA", "JAVASCRIPT", "MYSQL", "MONGODB", "HTML"];

export function HeroMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const tween = gsap.to(el, {
      xPercent: -50,
      duration: 76,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  const Row = () => (
    <>
      {STACK.map((s) => (
        <span
          key={s}
          className="font-display flex items-center gap-10 text-white/[0.09]  tracking-[0.18em] whitespace-nowrap"
          style={{ fontSize: "clamp(2rem, 5vw, 5rem)", letterSpacing: "-0.055em", fontWeight: 800 }}
        >
          {s}
          <span className="inline-block size-2 rounded-full bg-grad opacity-80" />
        </span>
      ))}
    </>
  );

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden">
      <div ref={trackRef} className="flex w-max items-center gap-10 whitespace-nowrap py-6">
        <Row />
        <Row />
      </div>
    </div>
  );
}
