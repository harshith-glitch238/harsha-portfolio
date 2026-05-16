import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { splitChars } from "../../lib/splitText";
import { MagneticButton } from "../ui-cinema/MagneticButton";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { getLenis } from "../../lib/lenis";

type Props = { startKey: number };

export function HeroCopy({ startKey }: Props) {
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!h1Ref.current) return;
    const h1Split = splitChars(h1Ref.current);
    const eyeSplit = eyebrowRef.current ? splitChars(eyebrowRef.current) : null;

    gsap.set(h1Split.chars, { yPercent: 110 });
    if (eyeSplit) gsap.set(eyeSplit.chars, { yPercent: 110 });
    gsap.set(subRef.current, { opacity: 0, y: 24, filter: "blur(8px)" });
    gsap.set(ctaRef.current, { opacity: 0, y: 18 });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });

    if (eyeSplit) {
      tl.to(eyeSplit.chars, { yPercent: 0, duration: 0.9, stagger: 0.02 });
    }
    tl.to(h1Split.chars, { yPercent: 0, duration: 1.4, stagger: 0.035 }, "-=0.55")
      .to(subRef.current, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1 }, "-=0.9")
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.9 }, "-=0.7");

    return () => {
      tl.kill();
      h1Split.cleanup();
      eyeSplit?.cleanup();
    };
  }, [startKey]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) getLenis()?.scrollTo(el, { offset: -40, duration: 1.6 });
  };

  return (
    <div className="relative z-[2] mx-auto max-w-[1600px] px-6 lg:px-10">
      <div
        ref={eyebrowRef}
        className="font-mono mb-8 text-[11px] tracking-[0.3em] text-white/55"
      >
        [ HYD · CS ENGINEERING · 2026 ]
      </div>

      <h1
        ref={h1Ref}
        className="font-display text-white font-medium leading-[0.88] tracking-tight"
        style={{
          fontSize: "clamp(3.2rem, 11vw, 12rem)",
          letterSpacing: "-0.04em",
        }}
      >
        Harshith Gampa
      </h1>

      <p ref={subRef} className="mt-8 max-w-xl text-base text-white/65 sm:text-lg">
        Frontend engineer & AI builder crafting{" "}
        <span className="text-grad font-medium">high-performance</span> web
        experiences from Hyderabad.
      </p>

      <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-3">
        <MagneticButton variant="gradient" onClick={() => goTo("work")} strength={0.4}>
          View Work <ArrowUpRight className="size-4" />
        </MagneticButton>
        <MagneticButton onClick={() => goTo("contact")}>
          Get in touch <ArrowDown className="size-4" />
        </MagneticButton>
      </div>
    </div>
  );
}