import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const trail = trailRef.current!;

    const qxD = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3.out" });
    const qyD = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3.out" });
    const qxR = gsap.quickTo(ring, "x", { duration: 0.6, ease: "expo.out" });
    const qyR = gsap.quickTo(ring, "y", { duration: 0.6, ease: "expo.out" });
    const qxT = gsap.quickTo(trail, "x", { duration: 0.9, ease: "expo.out" });
    const qyT = gsap.quickTo(trail, "y", { duration: 0.9, ease: "expo.out" });
    const qrot = gsap.quickTo(ring, "rotate", { duration: 0.6, ease: "expo.out" });
    const qsx = gsap.quickTo(ring, "scaleX", { duration: 0.4, ease: "expo.out" });
    const qsy = gsap.quickTo(ring, "scaleY", { duration: 0.4, ease: "expo.out" });

    let lastX = 0,
      lastY = 0,
      lastT = performance.now();

    const onMove = (e: PointerEvent) => {
      qxD(e.clientX);
      qyD(e.clientY);
      qxR(e.clientX);
      qyR(e.clientY);
      qxT(e.clientX);
      qyT(e.clientY);
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const v = Math.min(2.4, Math.hypot(dx, dy) / dt);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      qrot(angle);
      qsx(1 + v * 0.35);
      qsy(1 - v * 0.18);
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
    };

    const setState = (hovered: boolean, label?: string) => {
      gsap.to(ring, {
        scale: hovered ? 1.8 : 1,
        borderColor: hovered ? "rgba(255,107,53,0.9)" : "rgba(255,255,255,0.35)",
        duration: 0.5,
        ease: "expo.out",
      });
      gsap.to(dot, { scale: hovered ? 0.4 : 1, duration: 0.4, ease: "expo.out" });
      if (labelRef.current) {
        labelRef.current.textContent = label ?? "";
        gsap.to(labelRef.current, { autoAlpha: label ? 1 : 0, duration: 0.3 });
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const trigger = t.closest<HTMLElement>("[data-cursor]");
      if (trigger) {
        setState(true, trigger.dataset.cursor === "view" ? "VIEW" : undefined);
      } else {
        setState(false);
      }
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.7, duration: 0.18, ease: "power3.out" });
    };
    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.5, ease: "expo.out" });
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      <div
        ref={trailRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[99] -translate-x-1/2 -translate-y-1/2"
        style={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(232,0,45,0.18), rgba(255,107,53,0.05) 45%, transparent 70%)",
          filter: "blur(6px)",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.35)",
        }}
      >
        <span
          ref={labelRef}
          className="font-mono absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] tracking-widest text-white opacity-0"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ width: 6, height: 6, borderRadius: "50%", background: "#fff" }}
      />
    </>
  );
}
