import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsoLayoutEffect } from "../../hooks/useIsoLayoutEffect";
import { useMagnetic } from "../../hooks/useMagnetic";
import { splitChars } from "../../lib/splitText";
import { cn } from "../../lib/utils";

type Project = {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  year: string;
  role: string;
  stack: string[];
  metric: { label: string; value: string }[];
  gradient: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    index: "001",
    title: "Spinly",
    subtitle: "Web Based Random Choice Maker",
    summary:
      "An interactive random choice tool designed to simplify decisions through smooth animations and instant selection.",
    tags: ["Spin Wheel", "Decision Maker", "Randomizer"],
    year: "2026",
    role: "Front-end Developer",
    stack: ["html", "css", "javascript"],
    metric: [
      { label: "Decision Modes", value: "3+" },
      { label: "Choice Capacity", value: "100+" },
      { label: "Animations", value: "Smooth" },
    ],
    gradient:
      "radial-gradient(120% 80% at 20% 20%, #e8002d33 0%, transparent 60%), radial-gradient(120% 80% at 80% 80%, #ff6b3533 0%, transparent 55%)",
    accent: "#e8002d",
  },
  {
    index: "002",
    title: "TypeFlow",
    subtitle: "Web Based Typing Speed Test",
    summary:
      "A responsive typing speed application with real-time WPM tracking, accuracy analysis, and performance insights.",
    tags: ["Typing Test", "Speed Test"],
    year: "2026",
    role: "Front-end Developer",
    stack: ["html", "css", "javascript"],
    metric: [
      { label: "Live WPM", value: "Real-time" },
      { label: "Accuracy", value: "Tracked" },
      { label: "Test Modes", value: "Multiple" },
    ],
    gradient:
      "radial-gradient(120% 80% at 80% 20%, #ff6b3540 0%, transparent 60%), radial-gradient(120% 80% at 20% 80%, #ffd70022 0%, transparent 55%)",
    accent: "#ff6b35",
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Headline split-reveal
      const head = headerRef.current?.querySelector<HTMLElement>("[data-head]");
      const eye = headerRef.current?.querySelector<HTMLElement>("[data-eye]");
      const cleanups: Array<() => void> = [];
      if (head) {
        const s = splitChars(head);
        cleanups.push(s.cleanup);
        gsap.set(s.chars, { yPercent: 115 });
        gsap.to(s.chars, {
          yPercent: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.022,
          scrollTrigger: { trigger: headerRef.current, start: "top 75%" },
        });
      }
      if (eye) {
        const s = splitChars(eye);
        cleanups.push(s.cleanup);
        gsap.set(s.chars, { yPercent: 115 });
        gsap.to(s.chars, {
          yPercent: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.015,
          scrollTrigger: { trigger: headerRef.current, start: "top 80%" },
        });
      }

      // Horizontal pin
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", track);
      if (panels.length === 0) return;

      const getDistance = () => track.scrollWidth - window.innerWidth;

      const horizontal = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top+=72 top",
          end: () => "+=" + getDistance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress * (panels.length - 1);
            const idx = Math.round(p);
            setActive((prev) => (prev === idx ? prev : idx));
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      // Per-panel parallax and reveal
      panels.forEach((panel) => {
        const media = panel.querySelector<HTMLElement>("[data-media]");
        const inner = panel.querySelector<HTMLElement>("[data-inner]");
        const meta = panel.querySelectorAll<HTMLElement>("[data-meta]");
        const title = panel.querySelector<HTMLElement>("[data-title]");

        if (media) {
          gsap.fromTo(
            media,
            { scale: 1.18, filter: "blur(14px)", opacity: 0.4 },
            {
              scale: 1,
              filter: "blur(0px)",
              opacity: 1,
              ease: "expo.out",
              duration: 1.4,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left 80%",
                end: "left 30%",
                scrub: true,
              },
            },
          );
          gsap.to(media, {
            xPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontal,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          });
        }

        if (inner) {
          gsap.fromTo(
            inner,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "expo.out",
              duration: 1,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left 70%",
                end: "left 30%",
                scrub: true,
              },
            },
          );
        }

        if (title) {
          const sp = splitChars(title);
          cleanups.push(sp.cleanup);
          gsap.fromTo(
            sp.chars,
            { yPercent: 110 },
            {
              yPercent: 0,
              ease: "expo.out",
              duration: 1,
              stagger: 0.02,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left 60%",
                toggleActions: "play none none reverse",
              },
            },
          );
        }

        meta.forEach((m, i) => {
          gsap.fromTo(
            m,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "expo.out",
              duration: 0.9,
              delay: i * 0.04,
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontal,
                start: "left 55%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });
      });

      return () => {
        cleanups.forEach((c) => c());
      };
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  // Animated counter
  useEffect(() => {
    if (counterRef.current) {
      counterRef.current.textContent = String(active + 1).padStart(2, "0");
    }
  }, [active]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative min-h-[115vh] overflow-hidden border-t border-white/5 bg-[color:var(--ink)]"
    >
      {/* HUD grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative h-screen w-full">
        {/* Top header */}
        <div
          ref={headerRef}
          className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-end justify-between px-6 pt-20 lg:px-10"
        >
          <div>
            <div
              data-eye
              className="font-mono mb-4 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-white/45"
            >
              <span className="h-px w-8 bg-white/30" />
              02 · Selected Work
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
              Case <span className="text-grad">studies</span>
            </h2>
          </div>

          <div className="font-mono hidden flex-col items-end gap-2 text-[11px] tracking-[0.3em] text-white/45 md:flex">
            <div>
              <span ref={counterRef} className="text-white tabular">
                01
              </span>
              <span className="mx-2 opacity-40">/</span>
              <span className="tabular">{String(PROJECTS.length).padStart(2, "0")}</span>
            </div>
            <div className="text-white/30">DRAG · SCROLL · EXPLORE</div>
          </div>
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          className="flex h-full items-center pt-51 lg:pt-59 will-change-transform"
          style={{ width: "max-content" }}
        >
          <div className="w-[18vw] lg:w-[20vw] shrink-0" />
          {PROJECTS.map((p, i) => (
            <ProjectPanel key={p.index} project={p} isActive={active === i} />
          ))}
          <div className="w-[18vw] lg:w-[20vw] shrink-0" />
        </div>

        {/* Bottom progress rail */}
        <div className="pointer-events-none absolute -bottom-12 left-0 right-0 z-20 px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <div className="font-mono text-[10px] tracking-[0.24em] text-white/40">PROGRESS</div>
            <div className="relative  h-px flex-1 overflow-hidden bg-white/10">
              <div
                ref={progressRef}
                className="bg-grad  h-full origin-left will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <div className="font-mono text-[10px] tracking-[0.24em] text-white/40">
              {PROJECTS[active]?.title.toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({ project, isActive }: { project: Project; isActive: boolean }) {
  const magRef = useMagnetic<HTMLDivElement>(0.08);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  // Mouse-follow glow
  useEffect(() => {
    const el = cardRef.current;
    const glow = glowRef.current;
    if (!el || !glow) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      glow.style.background = `radial-gradient(420px circle at ${x}% ${y}%, ${project.accent}33, transparent 60%)`;
    };
    const onLeave = () => {
      glow.style.background = "transparent";
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [project.accent]);

  return (
    <article
      data-panel
      className="relative flex h-[66vh] w-[66vw] shrink-0 items-center px-6 lg:w-[72vw] lg:px-10"
    >
      <div 
        ref={magRef} 
        className={cn(
          "relative grid h-full w-full grid-cols-1 lg:grid-cols-12",
          "overflow-hidden rounded-[32px]",
          "border border-white/10",
          "bg-[rgba(255,255,255,0.02)] backdrop-blur-[2px]",
          "transition-all duration-700",
          isActive && "border-white/18 shadow-[0_0_40px_rgba(255,255,255,0.04)]"
        )}
      >
        {/* Media */}
        <div
          ref={cardRef}
          data-cursor="hover"
          className={cn(
            "group relative col-span-1 overflow-hidden lg:col-span-7",
            "bg-[color:var(--ink-2)]",
          )}
        >
          {/* layered background */}
          <div
            data-media
            className="absolute inset-0 will-change-transform"
            style={{ background: project.gradient }}
          />
          {/* index */}
          <div className="font-mono absolute top-6 left-6 z-10 text-[11px] tracking-[0.3em] text-white/45">
            <span className="text-white/80">{project.index}</span>
            <span className="mx-2 opacity-40">/</span>
            <span>{project.year}</span>
          </div>
          {/* corner ticks */}
          <Tick className="top-3 left-4 rotate-90" />
          <Tick className="top-3 right-3 rotate-180" />
          <Tick className="bottom-4 left-4" />
          <Tick className="bottom-4 right-3 rotate-270" />

          {/* big number */}
          <div
            className="font-display absolute -bottom-4 right-7 select-none text-white/[0.04]"
            style={{ fontSize: "clamp(10rem, 22vw, 22rem)", lineHeight: 0.85 }}
          >
            {project.index}
          </div>

          {/* metrics */}
          <div className="absolute bottom-5 left-15 right-5 z-10 flex flex-wrap gap-x-8 gap-y-3">
            {project.metric.map((m) => (
              <div data-meta key={m.label} className="font-mono">
                <div className="text-[10px] tracking-[0.3em] text-white/40">{m.label}</div>
                <div className="tabular text-lg text-white/90">{m.value}</div>
              </div>
            ))}
          </div>

          {/* mouse glow */}
          <div
            ref={glowRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-[background] duration-300"
          />

          {/* animated border trace */}
          <BorderTrace accent={project.accent} active={isActive} />
        </div>

        {/* Copy */}
        <div 
          data-inner 
            className="
              col-span-1
              flex flex-col justify-between
              px-8 py-6
              lg:col-span-5 lg:px-10 lg:py-10
              border-l border-white/6
              bg-gradient-to-r
              from-white/[0.02]
              to-transparent
            "
        >
          <div
            data-meta
            className="font-mono flex items-center gap-3 text-[10px] tracking-[0.3em] text-white/45"
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: project.accent, boxShadow: `0 0 12px ${project.accent}` }}
            />
            {project.role.toUpperCase()} · {project.tags.join(" / ")}
          </div>
          <h3
            data-title
            className="font-display mb-2 overflow-hidden text-white"
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
              letterSpacing: "-0.035em",
              lineHeight: 0.95,
            }}
          >
            {project.title}
          </h3>
          <div data-meta className="text-sm text-white/35 tracking-wide uppercase font-mono">
            {project.subtitle}
          </div>
          <p data-meta className="max-w-md text-[15px] leading-[1.75] text-white/70">
            {project.summary}
          </p>

          <div data-meta className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white/55"
              >
                {s}
              </span>
            ))}
          </div>

          <div data-meta>
            <button
              data-cursor="hover"
              className="group relative inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-2.5 text-[12px] font-mono uppercase tracking-[0.2em] text-white/70 transition-all duration-500 hover:border-white/35 hover:text-white"
              style={{
                boxShadow: `0 0 0 0 ${project.accent}`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 18px ${project.accent}40`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0 0 ${project.accent}`;
              }}
            >
              View Case Study
              <svg
                width="9"
                height="9"
                viewBox="0 0 10 10"
                fill="none"
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function Tick({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute z-10", className)}>
      <div className="h-3 w-px bg-white/30" />
      <div className="h-px w-3 bg-white/30" />
    </div>
  );
}

function BorderTrace({ accent, active }: { accent: string; active: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-700",
        active ? "opacity-100" : "opacity-40",
      )}
      style={{
        background: "transparent",
        WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        padding: "0",
      }}
    />
  );
}
