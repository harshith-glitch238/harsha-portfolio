import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitChars } from "../../lib/splitText";

const STATS = [
  { k: "18", l: "AGE · YRS" },
  { k: "06+", l: "LANGUAGES" },
  { k: "20+", l: "PROJECTS" },
  { k: "∞", l: "CURIOSITY" },
];

const FACTS: [string, string][] = [
  ["LOCATION", "Hyderabad · IN"],
  ["FOCUS", "Frontend · AI · Systems"],
  ["STATUS", "Open to collaborations"],
  ["STACK", "React · TS · Three · Python"],
];

export function About() {
  const rootRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const eye = eyebrowRef.current ? splitChars(eyebrowRef.current) : null;
      const head = headlineRef.current ? splitChars(headlineRef.current) : null;

      if (eye) gsap.set(eye.chars, { yPercent: 115 });
      if (head) gsap.set(head.chars, { yPercent: 115 });
      gsap.set(paraRef.current, { opacity: 0, y: 20, filter: "blur(8px)" });
      gsap.set(portraitRef.current, { opacity: 0, scale: 1.08, filter: "blur(12px)" });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });

      const statItems = statsRef.current?.querySelectorAll("[data-stat]") ?? [];
      const factItems = factsRef.current?.querySelectorAll("[data-fact]") ?? [];
      gsap.set(statItems, { opacity: 0, y: 28 });
      gsap.set(factItems, { opacity: 0, y: 14 });

      const tl = gsap.timeline({
        defaults: { ease: "expo.out" },
        scrollTrigger: {
          trigger: rootRef.current!,
          start: "top 70%",
          end: "top 20%",
          toggleActions: "play none none reverse",
        },
      });

      if (eye) tl.to(eye.chars, { yPercent: 0, duration: 0.9, stagger: 0.02 });
      tl.to(lineRef.current, { scaleX: 1, duration: 1.0, ease: "power3.inOut" }, "-=0.7");
      if (head) tl.to(head.chars, { yPercent: 0, duration: 1.2, stagger: 0.025 }, "-=0.85");
      tl.to(portraitRef.current, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.4 }, "-=1.0")
        .to(paraRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.0 }, "-=1.05")
        .to(statItems, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, "-=0.85")
        .to(factItems, { opacity: 1, y: 0, duration: 0.7, stagger: 0.06 }, "-=0.7");

      ScrollTrigger.create({
        trigger: rootRef.current!,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        onUpdate: (s) => {
          if (portraitRef.current) {
            gsap.set(portraitRef.current, { yPercent: (s.progress - 0.5) * -14 });
          }
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      className="relative isolate overflow-hidden border-t border-white/5 px-6 py-32 lg:px-10 lg:py-44"
      style={{
        background:
          "radial-gradient(120% 80% at 80% 0%, rgba(232,0,45,0.08) 0%, transparent 55%), linear-gradient(180deg, #06060c 0%, #0a0a0f 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[0] opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(232,0,45,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(232,0,45,0.7) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage: "radial-gradient(ellipse at 70% 30%, black 25%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 25%, transparent 75%)",
        }}
      />

      <div className="relative z-[1] mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div ref={eyebrowRef} className="font-mono mb-6 inline-block overflow-hidden text-[10px] tracking-[0.4em] text-white/55">
            [ 01 — ABOUT · OPERATOR PROFILE ]
          </div>

          <div ref={lineRef} className="mb-10 h-px w-40 bg-gradient-to-r from-[color:var(--red)] via-[color:var(--orange)] to-[color:var(--gold)]" />

          <h2
            ref={headlineRef}
            className="font-display font-medium text-white"
            style={{
              fontSize: "clamp(2.2rem, 5.4vw, 5.4rem)",
              letterSpacing: "-0.035em",
              lineHeight: 0.95,
            }}
          >
            Engineer by training, builder by instinct — shipping cinematic web experiences from Hyderabad.
          </h2>

          <p ref={paraRef} className="mt-8 max-w-2xl text-base text-white/65 sm:text-lg">
            I'm <span className="text-white">Harshith Gampa</span>, an 18-year-old CS engineering
            student obsessed with the seam between{" "}
            <span className="text-grad font-medium">design</span>,{" "}
            <span className="text-grad font-medium">performance</span>, and{" "}
            <span className="text-grad font-medium">intelligence</span>. I build interfaces that move
            with intent — React, TypeScript, Three.js, GSAP — and explore AI/ML systems that turn
            raw data into useful tools.
          </p>

          <div ref={factsRef} className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 sm:max-w-xl">
            {FACTS.map(([k, v]) => (
              <div key={k} data-fact className="border-l border-white/10 pl-4">
                <div className="font-mono text-[9px] tracking-[0.35em] text-white/40">{k}</div>
                <div className="mt-1.5 text-sm text-white/85">{v}</div>
              </div>
            ))}
          </div>

          <div ref={statsRef} className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.l} data-stat className="relative">
                <div
                  className="font-display text-white"
                  style={{ fontSize: "clamp(2rem, 3.8vw, 3.4rem)", letterSpacing: "-0.04em", lineHeight: 1 }}
                >
                  {s.k}
                </div>
                <div className="font-mono mt-2 text-[9px] tracking-[0.32em] text-white/45">{s.l}</div>
                <div className="mt-3 h-px w-10 bg-gradient-to-r from-[color:var(--red)] to-transparent" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div
            ref={portraitRef}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10"
            style={{
              background:
                "radial-gradient(80% 80% at 30% 20%, rgba(232,0,45,0.45), transparent 60%), radial-gradient(60% 60% at 80% 80%, rgba(255,215,0,0.25), transparent 65%), linear-gradient(160deg, #1a0008, #06060c)",
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0 1px, transparent 1px 3px)",
              }}
            />
            {(["tl","tr","bl","br"] as const).map((c) => (
              <span
                key={c}
                aria-hidden
                className={`absolute size-5 border-[color:var(--red)]/70 ${
                  c === "tl" ? "left-3 top-3 border-l border-t" :
                  c === "tr" ? "right-3 top-3 border-r border-t" :
                  c === "bl" ? "bottom-3 left-3 border-b border-l" :
                  "bottom-3 right-3 border-b border-r"
                }`}
              />
            ))}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="font-display text-white/95"
                style={{ fontSize: "clamp(6rem, 14vw, 12rem)", letterSpacing: "-0.06em", lineHeight: 1 }}
              >
                HG
              </div>
            </div>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-[0.35em] text-white/55">SUBJECT · HG_01</span>
              <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.35em] text-white/55">
                <span className="inline-block size-1.5 animate-breathe rounded-full bg-[color:var(--status)]" />
                LIVE
              </span>
            </div>
          </div>

          <div className="absolute -left-4 top-10 hidden items-center gap-2 rounded-full border border-white/10 bg-[color:var(--ink-2)]/80 px-4 py-2 backdrop-blur md:flex">
            <span className="inline-block size-1.5 rounded-full bg-[color:var(--gold)]" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-white/75">SHIPPING · DAILY</span>
          </div>
          <div className="absolute -right-4 bottom-16 hidden items-center gap-2 rounded-full border border-white/10 bg-[color:var(--ink-2)]/80 px-4 py-2 backdrop-blur md:flex">
            <span className="inline-block size-1.5 rounded-full bg-[color:var(--red)]" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-white/75">AI · R&amp;D</span>
          </div>
        </div>
      </div>
    </section>
  );
}
