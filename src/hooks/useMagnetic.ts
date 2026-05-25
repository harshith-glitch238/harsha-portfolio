import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function useMagnetic<T extends HTMLElement = HTMLElement>(strength = 0.2, ease = 0.08) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    // Set up quickTo for smooth interpolation using GSAP.
    // gsap.quickTo is highly optimized for performance and avoids the overhead of creating new tweens.
    const qx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const qy = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      
      // Subtract current GSAP transform values to get the original, untranslated bounding box center.
      // This prevents the feedback loop (jitter) that happens when the element moves relative to the cursor.
      const currentX = (gsap.getProperty(el, "x") as number) || 0;
      const currentY = (gsap.getProperty(el, "y") as number) || 0;
      
      const cx = r.left - currentX + r.width / 2;
      const cy = r.top - currentY + r.height / 2;
      
      const targetX = (e.clientX - cx) * strength;
      const targetY = (e.clientY - cy) * strength;
      
      qx(targetX);
      qy(targetY);
    };

    const onLeave = () => {
      qx(0);
      qy(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      // Clean up active GSAP tweens on this element on unmount
      gsap.killTweensOf(el);
    };
  }, [strength, ease]);

  return ref;
}

