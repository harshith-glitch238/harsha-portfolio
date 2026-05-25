import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "../../hooks/useIsoLayoutEffect";
import { splitChars } from "../../lib/splitText";
import { cn } from "../../lib/utils";

type Entry = {
  year: string;
  period: string;
  role: string;
  org: string;
  location: string;
  summary: string;
  highlights: string[];
  tag: string;
};

const TIMELINE: Entry[] = [
  {
    year: "2026",
    period: "Present",
    role: "1st Year",
    org: "Malla Reddy College of Engineering",
    location: "Hyderabad, IN",
    summary:
      "Shipping AI-native interfaces and cinematic web experiences for founders and design-led teams worldwide.",
    highlights: ["Multi-agent runtimes", "Realtime UI systems", "Motion engineering"],
    tag: "NOW",
  },
  {
    year: "2027",
    period: "Jun → Dec",
    role: "2nd Year",
    org: "Apex Telemetry",
    location: "Remote",
    summary:
      "Built a broadcast-grade race analytics platform — pushed Three.js + GSAP to render 1kHz telemetry at 120fps.",
    highlights: ["WebGL HUDs", "Edge data fan-out", "Design system from scratch"],
    tag: "BUILD",
  },
  {
    year: "2028",
    period: "Aug → May",
    role: "3rd Year",
    org: "Synapse Labs",
    location: "Bengaluru, IN",
    summary:
      "Trained and shipped diffusion-assisted creative tooling; reduced inference latency by 3× through speculative scheduling.",
    highlights: ["Diffusion eval", "WebGPU prototype", "Latency engineering"],
    tag: "RESEARCH",
  },
  {
    year: "2029",
    period: "Year One",
    role: "4thYear",
    org: "B.Tech · Hyderabad",
    location: "Hyderabad, IN",
    summary:
      "Began formal CS journey while shipping side projects nightly — open-source contributions to Three.js and GSAP communities.",
    highlights: ["Systems · Algorithms", "OSS contributions", "First client work"],
    tag: "ORIGIN",
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cleanups: Array<() => void> = [];

      // headline reveal
      const head = headRef.current?.querySelector<HTMLElement>("[data-head]");
      const eye = headRef.current?.querySelector<HTMLElement>("[data-eye]");
      [head, eye].forEach((el, i) => {
        if (!el) return;
        const s = splitChars(el);
        cleanups.push(s.cleanup);
        gsap.set(s.chars, { yPercent: 115 });
        gsap.to(s.chars, {
          yPercent: 0,
          duration: i === 0 ? 1 : 0.8,
          ease: "expo.out",
          stagger: 0.02,
          scrollTrigger: { trigger: headRef.current, start: "top 75%" },
        });
      });

      // progress rail scrub
      const entries = gsap.utils.toArray<HTMLElement>("[data-entry]", section);

      ScrollTrigger.create({
        trigger: railRef.current,
        start: "top 60%",
        end: "bottom 60%",
        scrub: 0.6,
        onUpdate: (s) => {
          if (fillRef.current) fillRef.current.style.transform = `scaleY(${s.progress})`;
          if (dotRef.current)
            dotRef.current.style.transform = `translate(-50%, ${s.progress * 100}%)`;

          // determine active entry by closest node
          const railRect = railRef.current?.getBoundingClientRect();
          if (!railRect) return;
          const railTop = railRect.top;
          const cursorY = railTop + railRect.height * s.progress;
          let nearest = 0;
          let bestDist = Infinity;
          entries.forEach((el, i) => {
            const r = el.getBoundingClientRect();
            const c = r.top + r.height / 2;
            const d = Math.abs(c - cursorY);
            if (d < bestDist) {
              bestDist = d;
              nearest = i;
            }
          });
          setActive((prev) => (prev === nearest ? prev : nearest));
        },
      });

      // staggered entry reveals
      entries.forEach((entry) => {
        const card = entry.querySelector<HTMLElement>("[data-card]");
        const year = entry.querySelector<HTMLElement>("[data-year]");
        const items = entry.querySelectorAll<HTMLElement>("[data-bullet]");
        const node = entry.querySelector<HTMLElement>("[data-node]");

        if (card) {
          gsap.fromTo(
            card,
            { y: 60, opacity: 0, filter: "blur(8px)" },
            {
              y: 0,
              opacity: 1,
              filter: "blur(0px)",
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: entry, start: "top 78%" },
            },
          );
        }
        if (year) {
          gsap.fromTo(
            year,
            { xPercent: -20, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: entry, start: "top 80%" },
            },
          );
        }
        if (node) {
          gsap.fromTo(
            node,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "back.out(1.6)",
              scrollTrigger: { trigger: entry, start: "top 78%" },
            },
          );
        }
        if (items.length) {
          gsap.fromTo(
            items,
            { x: 14, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.7,
              ease: "expo.out",
              stagger: 0.06,
              scrollTrigger: { trigger: entry, start: "top 72%" },
            },
          );
        }
      });

      return () => cleanups.forEach((c) => c());
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/5 px-6 py-32 lg:px-10 lg:py-40"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 40%, rgba(232,0,45,0.08), transparent 70%), radial-gradient(50% 40% at 80% 70%, rgba(255,107,53,0.05), transparent 70%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1400px]">
        {/* header */}
        <div ref={headRef} className="mb-20 lg:mb-28">
          <div
            data-eye
            className="font-mono mb-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-white/45"
          >
            <span className="h-px w-8 bg-white/30" />
            04 · Trajectory
          </div>
          <h2
            data-head
            className="font-display text-white"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              letterSpacing: "-0.04em",
              lineHeight: 0.92,
            }}
          >
            A timeline of <span className="text-grad">momentum</span>.
          </h2>
        </div>

        {/* timeline */}
        <div ref={railRef} className="relative grid grid-cols-12 gap-6 lg:gap-10">
          {/* rail */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-[28px] w-px md:left-[calc(16.666%-1px)] lg:left-[calc(16.666%-1px)]">
            <div className="absolute inset-0 bg-white/8" />
            <div
              ref={fillRef}
              className="bg-grad absolute inset-0 origin-top will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />
            <div
              ref={dotRef}
              className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full will-change-transform"
              style={{
                background: "var(--red)",
                boxShadow: "0 0 24px var(--red), 0 0 8px var(--orange)",
              }}
            />
          </div>

          {/* entries */}
          <ol className="col-span-12 flex flex-col gap-16 lg:gap-24">
            {TIMELINE.map((e, i) => (
              <li
                key={e.year + e.role}
                data-entry
                className="relative grid grid-cols-12 items-start gap-4 lg:gap-10"
              >
                {/* year column */}
                <div data-year className="col-span-12 pl-16 md:col-span-2 md:pl-0">
                  <div
                    className="font-display tabular text-white/80"
                    style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)", lineHeight: 1 }}
                  >
                    {e.year}
                  </div>
                  <div className="font-mono mt-2 text-[10px] tracking-[0.3em] text-white/40">
                    {e.period.toUpperCase()}
                  </div>
                </div>

                {/* node */}
                <div
                  data-node
                  className={cn(
                    "absolute top-2 left-[22px] z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border md:left-[calc(16.666%-7px)]",
                    active === i
                      ? "border-[color:var(--red)] bg-[color:var(--ink)]"
                      : "border-white/25 bg-[color:var(--ink)]",
                  )}
                  style={
                    active === i
                      ? {
                          boxShadow:
                            "0 0 0 4px rgba(232,0,45,0.18), 0 0 24px rgba(255,107,53,0.55)",
                        }
                      : undefined
                  }
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-all duration-500",
                      active === i ? "bg-grad scale-100" : "bg-white/30 scale-50",
                    )}
                  />
                </div>

                {/* card */}
                <div data-card className="col-span-12 pl-16 md:col-span-10 md:pl-10 lg:pl-16">
                  <div
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border bg-[color:var(--ink-2)]/60 p-6 backdrop-blur-sm transition-all duration-700 lg:p-8",
                      active === i ? "border-white/20" : "border-white/8",
                    )}
                  >
                    {/* hover gradient */}
                    <div
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700",
                        active === i && "opacity-100",
                      )}
                      style={{
                        background:
                          "radial-gradient(80% 60% at 0% 0%, rgba(232,0,45,0.10), transparent 60%), radial-gradient(60% 60% at 100% 100%, rgba(255,107,53,0.08), transparent 60%)",
                      }}
                    />
                    {/* corner tag */}
                    <div className="font-mono absolute top-5 right-5 inline-flex items-center gap-2 text-[10px] tracking-[0.3em] text-white/40">
                      <span
                        className={cn(
                          "inline-block h-1.5 w-1.5 rounded-full transition-all",
                          active === i
                            ? "bg-[color:var(--red)] shadow-[0_0_10px_var(--red)]"
                            : "bg-white/25",
                        )}
                      />
                      {e.tag}
                    </div>

                    <div className="relative">
                      <div className="font-mono mb-3 text-[11px] tracking-[0.3em] text-white/45">
                        {e.location.toUpperCase()}
                      </div>
                      <h3
                        className="font-display mb-1 text-white"
                        style={{
                          fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)",
                          letterSpacing: "-0.02em",
                          lineHeight: 1.05,
                        }}
                      >
                        {e.role}
                      </h3>
                      <div className="mb-5 text-base text-white/55">{e.org}</div>
                      <p className="mb-6 max-w-2xl text-[15px] leading-relaxed text-white/70">
                        {e.summary}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {e.highlights.map((h) => (
                          <li
                            data-bullet
                            key={h}
                            className="font-mono rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/55"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* bottom hairline */}
                    <div
                      className={cn(
                        "absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-1000",
                        active === i ? "scale-x-100" : "scale-x-0",
                      )}
                    >
                      <div className="bg-grad h-full w-full" />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
