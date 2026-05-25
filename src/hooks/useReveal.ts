import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DUR, EASE, prefersReducedMotion } from "../lib/motion";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Options = {
  /** translate-y in px to animate from. Default 40. */
  y?: number;
  /** stagger between siblings of the same parent. Default 0.08. */
  stagger?: number;
  /** When the trigger should fire on the root. Default 'top 85%'. */
  start?: string;
  /** Selector for children to stagger. If omitted, the root itself animates. */
  selector?: string;
  /** Duration override. */
  duration?: number;
};

/**
 * Centralized scroll-triggered reveal. Fades + lifts the target(s) once on
 * entry, respects reduced-motion, and disposes the trigger on unmount.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  opts: Options = {},
) {
  const { y = 40, stagger = 0.08, start = "top 85%", selector, duration = DUR.md } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(selector ? el.querySelectorAll(selector) : el, { opacity: 1, y: 0 });
      return;
    }

    const targets = selector ? el.querySelectorAll(selector) : el;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y, willChange: "transform, opacity" },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          ease: EASE.expo,
          stagger: selector ? stagger : 0,
          clearProps: "willChange",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [ref, y, stagger, start, selector, duration]);
}
