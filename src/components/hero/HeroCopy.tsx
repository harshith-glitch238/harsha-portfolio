import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { splitChars } from "../../lib/splitText";
import { MagneticButton } from "../ui-cinema/MagneticButton";
import { ArrowUpRight, FileText } from "lucide-react";
import { getLenis } from "../../lib/lenis";

type Props = { startKey: number };

const ROLES = [
  "Full-Stack Developer",
  "AI/ML Enthusiast",
  "CS Engineering Student",
  "Open Source Contributor",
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
    const b = splitChars(lastRef.current);
    const eye = eyebrowRef.current ? splitChars(eyebrowRef.current) : null;

    gsap.set([...a.chars, ...b.chars], { yPercent: 115 });
    if (eye) gsap.set(eye.chars, { yPercent: 115 });
    gsap.set(typerRef.current, { opacity: 0, y: 18 });
    gsap.set(taglineRef.current, { opacity: 0, y: 14, filter: "blur(6px)" });
    gsap.set(ctaRef.current, { opacity: 0, y: 14 });
    gsap.set(telemRef.current, { opacity: 0, y: 10 });

    const ease = "expo.out";
    const tl = gsap.timeline({ defaults: { ease }, delay: 0.2 });

    if (eye) tl.to(eye.chars, { yPercent: 0, duration: 0.9, stagger: 0.018 });
    tl.to(a.chars, { yPercent: 0, duration: 1.35, stagger: 0.04 }, "-=0.55")
      .to(b.chars, { yPercent: 0, duration: 1.35, stagger: 0.04 }, "-=1.1")
      .to(typerRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.75")
      .to(taglineRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.0 }, "-=0.7")
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.65")
      .to(telemRef.current, { opacity: 1, y: 0, duration: 0.8 }, "-=0.6");

    return () => {
      tl.kill();
      a.cleanup();
      b.cleanup();
      eye?.cleanup();
    };
  }, [startKey]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) getLenis()?.scrollTo(el, { offset: -40, duration: 1.6 });
  };

  return (
    <div className="relative z-[2] mx-auto w-full max-w-[1600px] px-6 text-center lg:px-10">
      {/* Eyebrow / telemetry strip */}
      <div
        ref={eyebrowRef}
        className="font-mono mx-auto mb-6 flex items-center justify-center gap-3 text-[10px] tracking-[0.4em] text-white/55"
      >
        <span className="inline-block size-1.5 animate-breathe rounded-full bg-[color:var(--status)]" />
        <span>SYS · ONLINE</span>
        <span className="h-px w-8 bg-white/15" />
        <span>HYD · 17.385°N</span>
        <span className="h-px w-8 bg-white/15" />
        <span>CS · ENG · 2026</span>
      </div>

      {/* Name — two-line stacked massive type */}
      <h1
        className="font-display mx-auto font-medium text-white"
        style={{
          fontSize: "clamp(3.6rem, 14vw, 14rem)",
          letterSpacing: "-0.055em",
          lineHeight: 0.86,
        }}
      >
        <span className="block overflow-hidden">
          <span ref={firstRef} className="inline-block">HARSHITH</span>
        </span>
        <span className="block overflow-hidden">
          <span ref={lastRef} className="text-grad inline-block">GAMPA</span>
        </span>
      </h1>

      {/* Typewriter role */}
      <div
        ref={typerRef}
        className="font-mono mx-auto mt-8 flex items-center justify-center gap-2 text-sm tracking-[0.18em] text-white/75 sm:text-base"
      >
        <span className="text-[color:var(--red)]">{`>`}</span>
        <span>{role}</span>
        <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-[color:var(--orange)]" />
      </div>

      {/* Tagline */}
      <p ref={taglineRef} className="mx-auto mt-5 max-w-xl text-sm text-white/55 sm:text-base">
        Turning ideas into reality — one line at a time.
      </p>

      {/* CTAs */}
      <div ref={ctaRef} className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <MagneticButton variant="gradient" onClick={() => goTo("work")} strength={0.4}>
          View Projects <ArrowUpRight className="size-4" />
        </MagneticButton>
        <MagneticButton onClick={() => goTo("contact")}>
          Resume <FileText className="size-4" />
        </MagneticButton>
      </div>

      {/* Telemetry chips */}
      <div
        ref={telemRef}
        className="font-mono mx-auto mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] tracking-[0.32em] text-white/40"
      >
        <span className="flex items-center gap-2">
          <span className="inline-block size-1 rounded-full bg-[color:var(--gold)]" />
          FPS · 60
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block size-1 rounded-full bg-[color:var(--orange)]" />
          LATENCY · 12MS
        </span>
        <span className="flex items-center gap-2">
          <span className="inline-block size-1 rounded-full bg-[color:var(--red)]" />
          BUILD · v2.6.0
        </span>
      </div>
    </div>
  );
}
