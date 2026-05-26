import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { splitChars } from "../../lib/splitText";
import profilePhoto from "../../assets/me.webp";

const STATS = [
  { k: "18", l: "AGE · YRS" },
  { k: "06+", l: "LANGUAGES" },
  { k: "1st", l: "YEAR · CS ENG" },
  { k: "9+", l: "TARGET CGPA" },
];

const FACTS: [string, string][] = [
  ["LOCATION", "Hyderabad · IN · GMT+5:30"],
  ["FOCUS", "Frontend · AI · Product"],
  ["READING", "UI/UX · Graphic Design"],
  ["STATUS", "Open to collaborations"],
];

const FactItem = ({ label, value }: { label: string; value: string }) => (
  <div data-fact className="border-l border-white/10 pl-4">
    <div className="font-mono text-[9px] tracking-[0.35em] text-white/40">{label}</div>
    <div className="mt-1.5 text-sm text-white/85">{value}</div>
  </div>
);

const StatItem = ({ stat, label }: { stat: string; label: string }) => (
  <div data-stat className="relative">
    <div
      className="font-display text-white tabular-nums"
      style={{
        fontSize: "clamp(2rem, 3.8vw, 3.4rem)",
        letterSpacing: "-0.04em",
        lineHeight: 1,
      }}
    >
      {stat}
    </div>
    <div className="font-mono mt-2 text-[9px] tracking-[0.32em] text-white/45">
      {label}
    </div>
    {/* Matching the premium gradient from earlier */}
    <div className="mt-3 h-px w-10 bg-gradient-to-r from-[color:var(--red)] via-[color:var(--orange)] to-[color:var(--gold)]" />
  </div>
);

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
      tl.to(
        portraitRef.current,
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.4 },
        "-=1.0",
      )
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
          <div
            ref={eyebrowRef}
            className="font-mono mb-6 inline-block overflow-hidden text-[10px] tracking-[0.4em] text-white/55"
          >
            [ 01 — ABOUT · PROFILE ]
          </div>

          <div ref={lineRef} className="mb-10 h-px w-40 bg-gradient-to-r from-[color:var(--red)] via-[color:var(--orange)] to-[color:var(--gold)]" />

          <h2
            ref={headlineRef}
            className="font-display font-medium text-white max-w-[15ch] drop-shadow-[0_10_60px_rgba(0,0,0,0.45)] "
            style={{
              fontSize: "clamp(2.16rem, 4.68vw, 5.22rem)",
              letterSpacing: "-0.042em",
              lineHeight: 0.92,
            }}
          >Building digital products with design, code,<br />and AI.
          </h2>

          <p ref={paraRef} className="mt-8 max-w-[58ch] text-base text-white/65 sm:text-lg will-change-[filter,transform]">
            I'm <span className="text-white">Harshith Gampa</span>, a Computer Science student
            focused on creating modern web experiences and practical AI projects. I turn ideas into
            polished products using <span className="text-white">React</span>,{" "}
            <span className="text-white">TypeScript</span>, and emerging AI tools—focusing on
            interfaces that feel <span className="text-grad font-medium">intentional</span> ,
            perform smoothly, and create real value.
            <br />
            <br />
            Currently exploring frontend engineering, AI systems, and product design.
          </p>

          <div ref={factsRef} className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 sm:max-w-xl">
            {FACTS.map(([k, v]) => (
              <FactItem key={k} label={k} value={v} />
            ))}
          </div>

          <div ref={statsRef} className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((s) => (
              <StatItem key={s.l} stat={s.k} label={s.l} />
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5 flex items-center justify-center">
          <div
            ref={portraitRef}
            className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-white/10 will-change-[filter,transform]"
            style={{
              background:
                "radial-gradient(80% 80% at 30% 20%, rgba(232,0,45,0.18), transparent 60%), radial-gradient(60% 60% at 80% 80%, rgba(255,215,0,0.25), transparent 65%), linear-gradient(160deg, #1a0008, #06060c)",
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
            {(["tl", "tr", "bl", "br"] as const).map((c) => (
              <span
                key={c}
                aria-hidden
                className={`absolute size-5 border-[color:var(--red)]/70 ${c === "tl"
                  ? "left-3 top-3 border-l border-t"
                  : c === "tr"
                    ? "right-3 top-3 border-r border-t"
                    : c === "bl"
                      ? "bottom-3 left-3 border-b border-l"
                      : "bottom-3 right-3 border-b border-r"
                  }`}
              />
            ))}
            <div className="absolute inset-0">
              <img
                src={profilePhoto}
                alt="Harshith"
                className="
                  h-full
                  w-full
                  object-cover
                  object-[center_28%]
                  scale-[1.00]
                  transition-transform
                  duration-700
                  hover:scale-[1.03]
                "
              />

              {/* cinematic dark overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,.55), rgba(0,0,0,.08) 35%, transparent)",
                  boxShadow: "0 40px 120px rgba(0,0,0,.45), inset 0 0 140px rgba(232,0,45,.08)",
                }}
              />

              {/* subtle glow */}
              <div
                className="absolute inset-0"
                style={{
                  boxShadow: "inset 0 0 140px rgba(232,0,45,.12)",
                }}
              />
            </div>
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
              <span className="font-mono text-[9px] tracking-[0.35em] text-white/55">
                SUBJECT · HG_01
              </span>
              <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.35em] text-white/55">
                <span className="inline-block size-1.5 animate-breathe rounded-full bg-[color:var(--status)]" />
                LIVE
              </span>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
