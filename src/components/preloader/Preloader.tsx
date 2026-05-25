import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type Props = { onDone: () => void };

export function Preloader({ onDone }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const counter = { v: 0 };
    const words = ["INITIALIZING", "CALIBRATING", "RENDERING", "READY"];

    // Word rotation
    const wordTl = gsap.timeline({ repeat: -1 });
    words.forEach((_, i) => {
      wordTl
        .to(wordsRef.current, {
          yPercent: -25 * i,
          duration: 0.6,
          ease: "expo.inOut",
        })
        .to({}, { duration: 0.5 });
    });

    // Document.fonts is a Host interface in lib.dom; avoid redeclaring it.
    type DocWithFonts = { fonts?: { ready: Promise<void> } };

    // Use fonts.ready + a minimum duration so we never flash
    const fontsReady = (document as unknown as DocWithFonts).fonts?.ready ?? Promise.resolve();
    const minTime = new Promise((r) => setTimeout(r, 1800));

    const tl = gsap.timeline({
      onComplete: () => {
        wordTl.kill();
        const numEl = numRef.current;
        const wordsEl = wordsRef.current;
        const topEl = topRef.current;
        const botEl = botRef.current;
        const finish = () => {
          setHidden(true);
          onDone();
        };
        if (!numEl || !wordsEl || !topEl || !botEl) {
          finish();
          return;
        }
        // Exit choreography
        const exit = gsap.timeline({
          onComplete: finish,
        });
        exit
          .to([numEl, wordsEl], {
            yPercent: -120,
            opacity: 0,
            duration: 0.7,
            ease: "expo.in",
            stagger: 0.05,
          })
          .to(topEl, { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "-=0.3")
          .to(botEl, { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, "<");
      },
    });

    tl.to(counter, {
      v: 100,
      duration: 2.4,
      ease: "power2.inOut",
      onUpdate: () => {
        if (numRef.current) {
          numRef.current.textContent = String(Math.floor(counter.v)).padStart(3, "0");
        }
      },
    });

    Promise.all([fontsReady, minTime]).then(() => {
      // ensure tween reaches 100
      tl.timeScale(Math.max(1, tl.progress() === 1 ? 1 : 2));
    });

    return () => {
      tl.kill();
      wordTl.kill();
    };
  }, [onDone]);

  if (hidden) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] pointer-events-none" aria-hidden>
      {/* Two split panels */}
      <div
        ref={topRef}
        className="absolute inset-x-0 top-0 h-1/2"
        style={{ background: "#06060c" }}
      />
      <div
        ref={botRef}
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: "#06060c" }}
      />

      {/* Ambient bloom behind */}
      <div
        className="absolute inset-0 z-[1] opacity-60"
        style={{
          background: "radial-gradient(60% 50% at 50% 60%, rgba(232,0,45,0.35), transparent 70%)",
        }}
      />

      {/* Top-left label */}
      <div className="absolute left-6 top-6 z-[3] font-mono text-[11px] tracking-[0.2em] text-white/60">
        HARSHITH GAMPA / PORTFOLIO ’26
      </div>

      {/* Top-right meta */}
      <div className="absolute right-6 top-6 z-[3] font-mono text-[11px] tracking-[0.2em] text-white/40">
        HYD · IND
      </div>

      {/* Centre stack */}
      <div className="absolute inset-0 z-[3] flex flex-col items-center justify-center">
        <span
          ref={numRef}
          className="font-display tabular text-white text-[14vw] leading-none font-medium"
          style={{ letterSpacing: "-0.04em" }}
        >
          000
        </span>
        <div className="mt-6 h-5 overflow-hidden">
          <div ref={wordsRef} className="font-mono text-[11px] tracking-[0.3em] text-white/55">
            <div className="h-5 leading-5">INITIALIZING</div>
            <div className="h-5 leading-5">CALIBRATING</div>
            <div className="h-5 leading-5">RENDERING</div>
            <div className="h-5 leading-5">READY</div>
          </div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="absolute bottom-6 left-6 right-6 z-[3] h-px hairline" />
    </div>
  );
}
