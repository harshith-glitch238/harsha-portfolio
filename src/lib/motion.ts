import gsap from "gsap";

export const EASE = {
  expo: "expo.out",
  power4: "power4.out",
  power3: "power3.out",
  swift: "cubic-bezier(0.65, 0, 0.35, 1)",
  inOut: "power3.inOut",
} as const;

export const DUR = {
  xs: 0.4,
  sm: 0.6,
  md: 0.9,
  lg: 1.2,
  xl: 1.6,
} as const;

export const STAGGER = {
  glyph: 0.025,
  line: 0.08,
  card: 0.12,
} as const;

// Register custom eases once
let registered = false;
export function registerMotion() {
  if (registered || typeof window === "undefined") return;
  registered = true;
  gsap.defaults({ ease: EASE.expo, duration: DUR.md });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
