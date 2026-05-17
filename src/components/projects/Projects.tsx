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
    title: "Velocity OS",
    subtitle: "AI-native operating layer",
    summary:
      "A real-time multi-agent runtime that orchestrates LLM workflows with sub-second telemetry, streaming UI, and adaptive routing across providers.",
    tags: ["AI/ML", "Realtime", "Systems"],
    year: "2025",
    role: "Lead Engineer",
    stack: ["TypeScript", "Rust", "Edge Functions", "WebSockets"],
    metric: [
      { label: "Latency", value: "42ms" },
      { label: "Throughput", value: "9.4k/s" },
      { label: "Uptime", value: "99.98%" },
    ],
    gradient: "radial-gradient(120% 80% at 20% 20%, #e8002d33 0%, transparent 60%), radial-gradient(120% 80% at 80% 80%, #ff6b3533 0%, transparent 55%)",
    accent: "#e8002d",
  },
  {
    index: "002",
    title: "Apex Telemetry",
    subtitle: "F1-grade race analytics",
    summary:
      "Cinematic data visualization platform translating raw CAN-bus telemetry into broadcast-ready interactive overlays — built for engineers, designed for storytellers.",
    tags: ["Data Viz", "WebGL", "Motion"],
    year: "2025",
    role: "Creative Engineer",
    stack: ["Three.js", "GSAP", "D3", "Cloudflare"],
    metric: [
      { label: "FPS", value: "120" },
      { label: "Channels", value: "248" },
      { label: "Sample", value: "1kHz" },
    ],
    gradient: "radial-gradient(120% 80% at 80% 20%, #ff6b3540 0%, transparent 60%), radial-gradient(120% 80% at 20% 80%, #ffd70022 0%, transparent 55%)",
    accent: "#ff6b35",
  },
  {
    index: "003",
    title: "Noir Commerce",
    subtitle: "Luxury storefront engine",
    summary:
      "Headless commerce platform with cinematic product theatre — scroll-pinned reveals, predictive prefetch, and a checkout that closes in three keystrokes.",
    tags: ["Commerce", "SSR", "Design"],
    year: "2024",
    role: "Full-Stack",
    stack: ["TanStack", "Postgres", "Stripe", "Lenis"],
    metric: [
      { label: "LCP", value: "0.8s" },
      { label: "CVR", value: "+38%" },
      { label: "AOV", value: "+22%" },
    ],
    gradient: "radial-gradient(120% 80% at 30% 70%, #ffd70028 0%, transparent 60%), radial-gradient(120% 80% at 70% 30%, #e8002d33 0%, transparent 55%)",
    accent: "#ffd700",
  },
  {
    index: "004",
    title: "Synapse Studio",
    subtitle: "Generative design canvas",
    summary:
      "Collaborative infinite-canvas tool where designers prompt, paint, and refine with realtime model inference — every brushstroke streamed to the GPU.",
    tags: ["Creative", "GPU", "Collab"],
    year: "2024",
    role: "Founding Engineer",
    stack: ["WebGPU", "CRDT", "Diffusion", "Yjs"],
    metric: [
      { label: "Peers", value: "64" },
      { label: "Infer", value: "180ms" },
      { label: "Canvas", value: "∞" },
    ],
    gradient: "radial-gradient(120% 80% at 50% 30%, #e8002d33 0%, transparent 60%), radial-gradient(120% 80% at 30% 80%, #ff6b3528 0%, transparent 55%)",
    accent: "#ff4d6d",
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
          start: "top top",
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
            }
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
            }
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
            }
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
            }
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
      className="relative overflow-hidden border-t border-white/5 bg-[color:var(--ink)]"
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
          className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-end justify-between px-6 pt-24 lg:px-10"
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
              <span ref={counterRef} className="text-white tabular">01</span>
              <span className="mx-2 opacity-40">/</span>
              <span className="tabular">{String(PROJECTS.length).padStart(2, "0")}</span>
            </div>
            <div className="text-white/30">DRAG · SCROLL · EXPLORE</div>
          </div>
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          className="flex h-full items-center will-change-transform"
          style={{ width: "max-content" }}
        >
          <div className="w-[14vw] shrink-0" />
          {PROJECTS.map((p, i) => (
            <ProjectPanel key={p.index} project={p} isActive={active === i} />
          ))}
          <div className="w-[14vw] shrink-0" />
        </div>

        {/* Bottom progress rail */}
        <div className="pointer-events-none absolute bottom-8 left-0 right-0 z-20 px-6 lg:px-10">
          <div className="flex items-center gap-4">
            <div className="font-mono text-[10px] tracking-[0.3em] text-white/40">PROGRESS</div>
            <div className="relative h-px flex-1 overflow-hidden bg-white/10">
              <div
                ref={progressRef}
                className="bg-grad h-full origin-left will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <div className="font-mono text-[10px] tracking-[0.3em] text-white/40">
              {PROJECTS[active]?.title.toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectPanel({ project, isActive }: { project: Project; isActive: boolean }) {
  const magRef = useMagnetic<HTMLDivElement>(0.12);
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
      className="relative flex h-[78vh] w-[78vw] shrink-0 items-center px-6 lg:w-[72vw] lg:px-10"
    >
      <div
        ref={magRef}
        className="relative grid h-full w-full grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Media */}
        <div
          ref={cardRef}
          data-cursor="hover"
          className={cn(
            "group relative col-span-1 overflow-hidden rounded-3xl border border-white/10 lg:col-span-7",
            "bg-[color:var(--ink-2)] transition-[border-color] duration-700",
            isActive && "border-white/20"
          )}
        >
          {/* layered background */}
          <div
            data-media
            className="absolute inset-0 will-change-transform"
            style={{ background: project.gradient }}
          />
          {/* mesh lines */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* index */}
          <div className="font-mono absolute top-6 left-6 z-10 text-[11px] tracking-[0.3em] text-white/45">
            <span className="text-white/80">{project.index}</span>
            <span className="mx-2 opacity-40">/</span>
            <span>{project.year}</span>
          </div>
          {/* corner ticks */}
          <Tick className="top-3 left-3" />
          <Tick className="top-3 right-3 rotate-90" />
          <Tick className="bottom-3 left-3 -rotate-90" />
          <Tick className="bottom-3 right-3 rotate-180" />

          {/* big number */}
          <div
            className="font-display absolute -bottom-6 right-6 select-none text-white/[0.04]"
            style={{ fontSize: "clamp(10rem, 22vw, 22rem)", lineHeight: 0.85 }}
          >
            {project.index}
          </div>

          {/* metrics */}
          <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-wrap gap-x-8 gap-y-3">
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
        <div data-inner className="col-span-1 flex flex-col justify-center lg:col-span-5">
          <div data-meta className="font-mono mb-5 flex items-center gap-3 text-[10px] tracking-[0.3em] text-white/45">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: project.accent, boxShadow: `0 0 12px ${project.accent}` }}
            />
            {project.role.toUpperCase()} · {project.tags.join(" / ")}
          </div>
          <h3
            data-title
            className="font-display mb-4 overflow-hidden text-white"
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
              letterSpacing: "-0.035em",
              lineHeight: 0.95,
            }}
          >
            {project.title}
          </h3>
          <div data-meta className="mb-6 text-base text-white/55">
            {project.subtitle}
          </div>
          <p data-meta className="mb-8 max-w-md text-[15px] leading-relaxed text-white/65">
            {project.summary}
          </p>

          <div data-meta className="mb-8 flex flex-wrap gap-2">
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
              className="group relative inline-flex items-center gap-3 text-sm tracking-wide text-white/80 hover:text-white"
            >
              <span className="relative">
                View case study
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-grad transition-transform duration-500 group-hover:scale-x-0" />
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-500 delay-100 group-hover:scale-x-100" />
              </span>
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 transition-all duration-500 group-hover:border-white/40 group-hover:rotate-45"
                style={{ boxShadow: `0 0 0 0 ${project.accent}` }}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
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
        active ? "opacity-100" : "opacity-40"
      )}
      style={{
        background: `linear-gradient(135deg, ${accent}00, ${accent}55, ${accent}00) border-box`,
        WebkitMask:
          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        padding: "1px",
      }}
    />
  );
}