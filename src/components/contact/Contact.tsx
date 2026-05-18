import { useEffect, useRef, useState, type FormEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMagnetic } from "../../hooks/useMagnetic";
import { splitChars } from "../../lib/splitText";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const PARTICLES = 22;

export function Contact() {
  const root = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const submitRef = useMagnetic<HTMLButtonElement>(0.35);

  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Reveal choreography
  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      // Headline char reveal
      const heading = headlineRef.current;
      let split: ReturnType<typeof splitChars> | null = null;
      if (heading) {
        split = splitChars(heading);
        gsap.set(split.chars, { yPercent: 110, rotateZ: 6, opacity: 0 });
        gsap.to(split.chars, {
          yPercent: 0,
          rotateZ: 0,
          opacity: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.018,
          scrollTrigger: { trigger: heading, start: "top 80%" },
        });
      }

      gsap.from(".contact-meta", {
        opacity: 0,
        y: 22,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60, filter: "blur(18px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "expo.out",
          scrollTrigger: { trigger: cardRef.current, start: "top 80%" },
        }
      );

      // Floating particles
      if (particlesRef.current) {
        const nodes = particlesRef.current.querySelectorAll<HTMLDivElement>(".c-particle");
        nodes.forEach((n) => {
          gsap.to(n, {
            y: () => gsap.utils.random(-60, 60),
            x: () => gsap.utils.random(-40, 40),
            opacity: () => gsap.utils.random(0.15, 0.55),
            duration: () => gsap.utils.random(6, 12),
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        });
      }

      // Drifting ambient orb
      if (orbRef.current) {
        gsap.to(orbRef.current, {
          x: 80,
          y: -40,
          duration: 9,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      return () => split?.cleanup();
    }, root);
    return () => ctx.revert();
  }, []);

  // Pointer-tracked card glow
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;
    setStatus("sending");
    // Simulated dispatch; replace with real handler when backend is wired.
    setTimeout(() => setStatus("done"), 1400);
  };

  const reset = () => {
    setForm({ name: "", email: "", message: "" });
    setStatus("idle");
  };

  return (
    <section
      ref={root}
      id="contact"
      className="relative overflow-hidden border-t border-white/5 px-6 py-32 lg:px-10 lg:py-44"
    >
      {/* Ambient orb */}
      <div
        ref={orbRef}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,0,45,0.22) 0%, rgba(255,107,53,0.12) 40%, transparent 70%)",
        }}
      />

      {/* Floating particles */}
      <div ref={particlesRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {Array.from({ length: PARTICLES }).map((_, i) => (
          <div
            key={i}
            className="c-particle absolute h-1 w-1 rounded-full bg-white/40"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              opacity: 0.25,
              boxShadow: "0 0 8px rgba(255,255,255,0.5)",
            }}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] gap-16 lg:grid-cols-12">
        {/* Left: copy */}
        <div className="lg:col-span-5">
          <div className="contact-meta font-mono mb-8 flex items-center gap-3 text-[11px] tracking-[0.3em] text-white/40">
            <span className="h-px w-8 bg-white/30" />
            05 — CONTACT
          </div>

          <h2
            ref={headlineRef}
            className="font-display text-white"
            style={{
              fontSize: "clamp(2.4rem, 6vw, 5.5rem)",
              letterSpacing: "-0.035em",
              lineHeight: 0.92,
            }}
          >
            Let&rsquo;s build something rare.
          </h2>

          <p className="contact-meta mt-8 max-w-md text-base leading-relaxed text-white/55">
            Currently accepting two collaborations for Q3. Selective, deliberate, and built with the same precision you see here.
          </p>

          <div className="contact-meta mt-12 space-y-4">
            {[
              ["EMAIL", "hello@studio.dev"],
              ["TELEGRAM", "@studio"],
              ["LOCATION", "Remote · GMT+2"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline gap-6 border-b border-white/5 pb-3">
                <span className="font-mono w-24 text-[10px] tracking-[0.3em] text-white/35">{k}</span>
                <span className="text-sm text-white/80">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form card */}
        <div className="lg:col-span-7">
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl lg:p-12"
            style={{
              backgroundImage:
                "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(232,0,45,0.10), transparent 55%)",
            }}
          >
            {/* Corner ticks */}
            <Tick className="left-3 top-3" />
            <Tick className="right-3 top-3 rotate-90" />
            <Tick className="bottom-3 left-3 -rotate-90" />
            <Tick className="bottom-3 right-3 rotate-180" />

            <div className="font-mono mb-8 flex items-center justify-between text-[10px] tracking-[0.3em] text-white/40">
              <span>TRANSMISSION / 001</span>
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e8002d] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e8002d]" />
                </span>
                CHANNEL OPEN
              </span>
            </div>

            {status === "done" ? (
              <SuccessState onReset={reset} />
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
                <Field
                  id="c-name"
                  label="Your Name"
                  value={form.name}
                  onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                  required
                />
                <Field
                  id="c-email"
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                  required
                />
                <Field
                  id="c-msg"
                  label="Tell me about the project"
                  textarea
                  value={form.message}
                  onChange={(v) => setForm((f) => ({ ...f, message: v }))}
                  required
                />

                <div className="flex items-center justify-between pt-2">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-white/35">
                    ENCRYPTED · END-TO-END
                  </span>
                  <button
                    ref={submitRef}
                    type="submit"
                    data-cursor="hover"
                    disabled={status === "sending"}
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium text-white transition-opacity disabled:opacity-70"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          "linear-gradient(135deg, #e8002d 0%, #ff6b35 100%)",
                        boxShadow: "0 12px 40px -12px rgba(232,0,45,0.7)",
                      }}
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 -translate-x-full rounded-full bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-0"
                    />
                    <span className="relative z-10 flex items-center gap-2">
                      {status === "sending" ? "Transmitting…" : "Send transmission"}
                      <Arrow />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  textarea,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const common = {
    id,
    value,
    required,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    className:
      "peer w-full bg-transparent pt-7 pb-2 text-base text-white outline-none placeholder-transparent",
  };
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`font-mono pointer-events-none absolute left-0 origin-left transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
          active
            ? "top-0 text-[10px] tracking-[0.3em] text-white/55"
            : "top-7 text-sm tracking-wide text-white/40"
        }`}
      >
        {label}
      </label>
      {textarea ? (
        <textarea rows={4} {...(common as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input type={type} {...(common as React.InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {/* Base line */}
      <span className="absolute bottom-0 left-0 h-px w-full bg-white/15" />
      {/* Animated underline */}
      <span
        aria-hidden
        className={`absolute bottom-0 left-0 h-px origin-left transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
        style={{
          width: "100%",
          background: "linear-gradient(90deg, #e8002d 0%, #ff6b35 60%, transparent 100%)",
          boxShadow: active ? "0 0 12px rgba(232,0,45,0.6)" : "none",
        }}
      />
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 20, filter: "blur(16px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "expo.out" }
    );
    const path = ref.current.querySelector("path");
    if (path) {
      const len = (path as SVGPathElement).getTotalLength();
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 1.1, ease: "expo.out", delay: 0.15 }
      );
    }
  }, []);
  return (
    <div ref={ref} className="flex flex-col items-center justify-center py-10 text-center">
      <div className="relative mb-6 flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-[#e8002d]/15 blur-xl" />
        <svg viewBox="0 0 48 48" className="relative h-16 w-16">
          <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(255,255,255,0.15)" />
          <path
            d="M14 25 L21 32 L34 17"
            fill="none"
            stroke="#ff6b35"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="font-display text-2xl text-white">Transmission received.</h3>
      <p className="mt-3 max-w-sm text-sm text-white/55">
        Expect a reply within 24 hours. Until then, the channel stays open.
      </p>
      <button
        onClick={onReset}
        data-cursor="hover"
        className="font-mono mt-8 text-[10px] tracking-[0.3em] text-white/50 transition-colors hover:text-white"
      >
        SEND ANOTHER →
      </button>
    </div>
  );
}

function Tick({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute h-3 w-3 ${className}`}
      style={{
        borderTop: "1px solid rgba(255,255,255,0.3)",
        borderLeft: "1px solid rgba(255,255,255,0.3)",
      }}
    />
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform duration-500 group-hover:translate-x-1">
      <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}