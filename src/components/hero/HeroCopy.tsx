import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { splitChars } from "../../lib/splitText";
import { MagneticButton } from "../ui-cinema/MagneticButton";
import { ArrowUpRight, FileText } from "lucide-react";
import { getLenis } from "../../lib/lenis";

type Props = { startKey: number };

const ROLES = [
  "Making machines do unreasonable things",
  "AI/ML Enthusiast",
  "CS Engineering · Hyderabad",
  "Obsessed with low-level abstractions",
];

function useTypewriter(words: string[], { type = 55, hold = 1400, erase = 28 } = {}) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const run = async () => {
      while (!cancelled) {
        const word = words[i % words.length];
        for (let c = 1; c <= word.length; c++) {
          if (cancelled) return;
          setText(word.slice(0, c));
          await new Promise((r) => (timer = setTimeout(r, type)));
        }
        await new Promise((r) => (timer = setTimeout(r, hold)));
        for (let c = word.length; c >= 0; c--) {
          if (cancelled) return;
          setText(word.slice(0, c));
          await new Promise((r) => (timer = setTimeout(r, erase)));
        }
        i++;
      }
    };
    run();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [words, type, hold, erase]);
  return text;
}

export function HeroCopy({ startKey }: Props) {
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLSpanElement>(null);
  const lastRef = useRef<HTMLSpanElement>(null);
  const typerRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const telemRef = useRef<HTMLDivElement>(null);

  const role = useTypewriter(ROLES);

  useEffect(() => {
    if (!firstRef.current || !lastRef.current) return;
    const a = splitChars(firstRef.current);
    const eye = eyebrowRef.current ? splitChars(eyebrowRef.current) : null;
    const b = lastRef.current;

    gsap.set(a.chars, { yPercent: 115 });
    if (eye) gsap.set(eye.chars, { yPercent: 115 });
    gsap.set(b, { yPercent: 115 });
    gsap.set(typerRef.current, { opacity: 0, y: 18 });
    gsap.set(taglineRef.current, { opacity: 0, y: 14, filter: "blur(6px)" });
    gsap.set(ctaRef.current, { opacity: 0, y: 14 });
    gsap.set(telemRef.current, { opacity: 0, y: 10 });

    const ease = "expo.out";
    const tl = gsap.timeline({ defaults: { ease }, delay: 0.2 });

    if (eye) tl.to(eye.chars, { yPercent: 0, duration: 0.9, stagger: 0.018 });
    tl.to(a.chars, { yPercent: 0, duration: 1.35, stagger: 0.04 }, "-=0.55")
      .to(b, { yPercent: 0, duration: 1.35 }, "-=1.1")
      .to(typerRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.75")
      .to(taglineRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.0 }, "-=0.7")
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.65")
      .to(telemRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6");

    return () => {
      tl.kill();
      a.cleanup();
      eye?.cleanup();
    };
  }, [startKey]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) getLenis()?.scrollTo(el, { offset: -40, duration: 1.6 });
  };

  return (
    <div className="relative z-[2] mx-auto w-full max-w-[1600px] px-6 text-center lg:px-10">
      {/* Top accent line */}
      <div
        ref={eyebrowRef}
        className="mx-auto mb-16 h-px w-full max-w-[420px] bg-gradient-to-r from-transparent via-[color:var(--red)]/40 to-transparent"
      />

      {/* Name — two-line stacked massive type */}
      <h1
        className="font-display mx-auto font-medium text-white drop-shadow-[0_0_25px_rgba(0,0,0,0.45)] will-change-[filter,transform]"
        style={{
          fontSize: "clamp(3.4rem, 12vw, 12.5rem)",
          letterSpacing: "-0.042em",
          lineHeight: 0.92,
        }}
      >
        <span className="block overflow-hidden">
          <span
            ref={firstRef}
            className="inline-block drop-shadow-[0_0_24px_rgba(0,0,0,0.42)]"
            style={{ opacity: 0.85, transform: "scale(0.88)", willChange: "transform, opacity" }}
          >
            HARSHITH
          </span>
        </span>

        <span className="block overflow-hidden">
          <span
            ref={lastRef}
            className="text-grad inline-block drop-shadow-[0_0_24px_rgba(0,0,0,0.42)]"
            style={{ opacity: 0.85, transform: "scale(0.88)", willChange: "transform, opacity" }}
          >
            GAMPA
          </span>
        </span>
      </h1>

      {/* Typewriter role */}
      <div
        ref={typerRef}
        className="font-mono mx-auto mt-7 flex items-center justify-center gap-2 text-sm tracking-[0.18em] text-white sm:text-base"
      >
        <span className="text-[color:var(--red)]">{`>`}</span>
        <span>{role}</span>
        <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[color:var(--orange)]" />
      </div>

      {/* Tagline */}
      <p ref={taglineRef} className="mx-auto mt-11 max-w-xl text-sm text-white/70 sm:text-wide">
        First-year CS student. Already experimenting with code, AI, and ideas.
      </p>

      {/* CTAs */}
      <div ref={ctaRef} className="relative z-10 flex items-center gap-2 justify-center mt-4">
        <div className="pointer-events-none absolute inset-x-75 -bottom-4 h-10 rounded-full bg-orange-500/10 blur-3xl" />
        <MagneticButton
          variant="gradient"
          onClick={() => goTo("work")}
          strength={0.4}
          className="h-10 rounded-xl  px-6 text-[13px] font-medium tracking-[0.08em] backdrop-blur-xl"
        >
          Explore Work
          <ArrowUpRight className="size-4" />
        </MagneticButton>

        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <MagneticButton
          onClick={() => goTo("contact")}
          className="h-10 rounded-xl border border-white/16  px-6 text-[13px] font-medium tracking-[0.08em] text-white backdrop-blur-xl hover:border-white/50"
        >
          View Résumé
          <FileText className="size-4" />
        </MagneticButton>
      </div>

      {/* Telemetry chips */}
      <div
        ref={telemRef}
        className="font-mono mx-auto mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] tracking-[0.32em] text-white/40"
      >
        <span className="flex items-center gap-2">
          <span className="inline-block size-1 rounded-full bg-[color:var(--gold)]" />
          LAST COMMIT · TODAY
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block size-1 rounded-full bg-[color:var(--orange)]" />
          STACK · C / PYTHON / JAVA
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block size-1 rounded-full bg-[color:var(--red)]" />
          STATUS · BUILDING
        </span>
      </div>
    </div>
  );
}
