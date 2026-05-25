import { SkillTile } from "./SkillTile";
import { ProficiencyBar } from "./ProficiencyBar";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { splitChars } from "../../lib/splitText";

gsap.registerPlugin(ScrollTrigger);

const MATRIX = [
  { name: "PYTHON", tag: "AI / AUTOMATION" },
  { name: "C / C++", tag: "SYSTEMS" },
  { name: "JAVA", tag: "OOP" },
  { name: "TYPESCRIPT", tag: "LOGIC" },
  { name: "HTML", tag: "STRUCTURE" },
  { name: "MYSQL", tag: "RELATIONAL DB" },

];

const BARS = [
  { name: "Data Structures and Algorithms", pct: 72 },
  { name: "Scripts and Web-Scraping", pct: 84 },
  { name: "Query Design & DB Modelling", pct: 68 },
];

export function Skills() {
  const rootRef = useRef<HTMLElement>(null);
  const eyeRef = useRef<HTMLDivElement>(null);
  const headLine1Ref = useRef<HTMLSpanElement>(null);
  const headLine2Ref = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const eye = eyeRef.current ? splitChars(eyeRef.current) : null;

    if (eye) gsap.set(eye.chars, { yPercent: 115 });
    gsap.set([headLine1Ref.current, headLine2Ref.current], { yPercent: 115 });
    gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });

    const tiles = matrixRef.current?.querySelectorAll("[data-tile]") ?? [];
    gsap.set(tiles, { opacity: 0, y: 20, filter: "blur(4px)" });

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" }, // Smoother, heavier easing for a premium feel
      scrollTrigger: {
        trigger: rootRef.current!,
        start: "top 75%",
        end: "top 25%",
        toggleActions: "play none none reverse",
      },
    });

    if (eye) tl.to(eye.chars, { yPercent: 0, duration: 0.9, stagger: 0.02 });
    tl.to(lineRef.current, { scaleX: 1, duration: 1.0, ease: "power3.inOut" }, "-=0.7");
    tl.to(
      [headLine1Ref.current, headLine2Ref.current],
      { yPercent: 0, duration: 1.1, stagger: 0.12 },
      "-=0.8",
    );
    tl.to(
      tiles,
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        stagger: { each: 0.06, from: "start" }, // Ordered stagger instead of random
      },
      "-=0.9",
    );
  }, { scope: rootRef });

  return (
    <section
      ref={rootRef}
      id="skills"
      className="relative isolate overflow-hidden border-t border-white/[0.03] px-6 py-32 lg:px-10 lg:py-44 bg-[#060609]"
    >
      {/* Deep, subtle ambient lighting replacing the chaotic grid */}
      <div
        className="pointer-events-none absolute inset-0 z-[0] opacity-40"
        style={{
          background: "radial-gradient(circle at 15% 0%, rgba(255,107,53,0.04) 0%, transparent 40%)",
        }}
      />

      <div className="relative z-[1] mx-auto w-full max-w-[1400px]">
        {/* Header */}
        <div className="mb-20 max-w-3xl">
          <div
            ref={eyeRef}
            className="font-mono mb-6 inline-block overflow-hidden text-[11px] tracking-[0.2em] text-white/50"
          >
            ACTIVE OBSESSIONS
          </div>
          <div
            ref={lineRef}
            className="mb-8 h-px w-32 bg-gradient-to-r from-[color:var(--red)] to-transparent"
          />
          <h2
            className="font-display text-[clamp(2rem,4vw,4rem)] font-light tracking-[-0.02em] [line-height:1.05] text-white/90"
          >
            <span className="block overflow-hidden">
              <span ref={headLine1Ref} className="inline-block will-change-transform">
                Skills developed through
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={headLine2Ref} className="inline-block will-change-transform">
                <span className="font-medium text-white">projects and experimentation</span>
              </span>
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Matrix */}
          <div ref={matrixRef} className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {MATRIX.map((s, i) => (
                <SkillTile key={s.name} name={s.name} tag={s.tag} index={i} />
              ))}
            </div>
          </div>

          {/* Telemetry */}
          <div className="lg:col-span-5 lg:pl-10">
            <div className="space-y-8">
              {BARS.map((b) => (
                <ProficiencyBar key={b.name} name={b.name} pct={b.pct} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}