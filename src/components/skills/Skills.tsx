import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitChars } from "../../lib/splitText";
import { SkillTile } from "./SkillTile";
import { ProficiencyBar } from "./ProficiencyBar";

const MATRIX: { name: string; tag: string }[] = [
  { name: "REACT",       tag: "UI" },
  { name: "TYPESCRIPT",  tag: "LANG" },
  { name: "NEXT.JS",     tag: "FRAMEWORK" },
  { name: "THREE.JS",    tag: "3D / WEBGL" },
  { name: "GSAP",        tag: "MOTION" },
  { name: "TAILWIND",    tag: "STYLE" },
  { name: "NODE",        tag: "RUNTIME" },
  { name: "PYTHON",      tag: "AI / ML" },
  { name: "C / C++",     tag: "SYSTEMS" },
  { name: "JAVA",        tag: "OOP" },
  { name: "MONGODB",     tag: "DB" },
  { name: "MYSQL",       tag: "DB" },
];

const BARS = [
  { name: "Frontend Engineering",  pct: 94 },
  { name: "Motion / Three.js",     pct: 86 },
  { name: "AI / ML Foundations",   pct: 78 },
  { name: "Backend & APIs",        pct: 74 },
  { name: "Systems / Algorithms",  pct: 70 },
];

export function Skills() {
  const rootRef = useRef<HTMLElement>(null);
  const eyeRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const eye = eyeRef.current ? splitChars(eyeRef.current) : null;
      const head = headRef.current ? splitChars(headRef.current) : null;

      if (eye) gsap.set(eye.chars, { yPercent: 115 });
      if (head) gsap.set(head.chars, { yPercent: 115 });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });

      const tiles = matrixRef.current?.querySelectorAll("[data-tile]") ?? [];
      gsap.set(tiles, { opacity: 0, y: 26, filter: "blur(6px)" });

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: rootRef.current!,
          start: "top 70%",
          end: "top 25%",
          toggleActions: "play none none reverse",
        },
      });

      if (eye) tl.to(eye.chars, { yPercent: 0, duration: 0.9, stagger: 0.02 });
      tl.to(lineRef.current, { scaleX: 1, duration: 1.0, ease: "power3.inOut" }, "-=0.7");
      if (head) tl.to(head.chars, { yPercent: 0, duration: 1.2, stagger: 0.025 }, "-=0.85");
      tl.to(
        tiles,
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.95,
          stagger: { each: 0.05, from: "random" },
        },
        "-=0.8"
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="skills"
      className="relative isolate overflow-hidden border-t border-white/5 px-6 py-32 lg:px-10 lg:py-44"
      style={{
        background:
          "radial-gradient(120% 80% at 10% 0%, rgba(255,107,53,0.07) 0%, transparent 55%), linear-gradient(180deg, #0a0a0f 0%, #06060c 100%)",
      }}
    >
      {/* HUD grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[0] opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,107,53,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,53,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 30% 30%, black 25%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at 30% 30%, black 25%, transparent 80%)",
        }}
      />

      <div className="relative z-[1] mx-auto w-full max-w-[1600px]">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <div ref={eyeRef} className="font-mono mb-6 inline-block overflow-hidden text-[10px] tracking-[0.4em] text-white/55">
            [ 03 — SKILLS · MATRIX ]
          </div>
          <div ref={lineRef} className="mb-8 h-px w-40 bg-gradient-to-r from-[color:var(--red)] via-[color:var(--orange)] to-[color:var(--gold)]" />
          <h2
            ref={headRef}
            className="font-display font-medium text-white"
            style={{
              fontSize: "clamp(2rem, 4.6vw, 4.8rem)",
              letterSpacing: "-0.035em",
              lineHeight: 0.95,
            }}
          >
            A modular stack — tuned for <span className="text-grad">speed</span>, <span className="text-grad">motion</span>, and <span className="text-grad">intelligence</span>.
          </h2>
        </div>

        {/* Two-column: matrix + bars */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Kinetic tile matrix */}
          <div ref={matrixRef} className="lg:col-span-7">
            <div className="font-mono mb-4 flex items-center justify-between text-[10px] tracking-[0.3em] text-white/40">
              <span>STACK · MATRIX</span>
              <span>{MATRIX.length} NODES · ACTIVE</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {MATRIX.map((s, i) => (
                <SkillTile key={s.name} name={s.name} tag={s.tag} index={i} />
              ))}
            </div>
          </div>

          {/* Proficiency bars */}
          <div className="lg:col-span-5">
            <div className="font-mono mb-4 flex items-center justify-between text-[10px] tracking-[0.3em] text-white/40">
              <span>PROFICIENCY · TELEMETRY</span>
              <span className="flex items-center gap-2">
                <span className="inline-block size-1.5 animate-breathe rounded-full bg-[color:var(--status)]" />
                LIVE
              </span>
            </div>
            <div className="rounded-sm border border-white/10 bg-[color:var(--ink-2)]/40 p-6 backdrop-blur-sm">
              <div className="space-y-6">
                {BARS.map((b) => (
                  <ProficiencyBar key={b.name} name={b.name} pct={b.pct} />
                ))}
              </div>

              <div className="font-mono mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-[9px] tracking-[0.3em] text-white/40">
                <div>
                  <div className="text-white/70">CORE</div>
                  <div className="mt-1">REACT · TS</div>
                </div>
                <div>
                  <div className="text-white/70">MOTION</div>
                  <div className="mt-1">GSAP · THREE</div>
                </div>
                <div>
                  <div className="text-white/70">AI</div>
                  <div className="mt-1">PY · TORCH</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
