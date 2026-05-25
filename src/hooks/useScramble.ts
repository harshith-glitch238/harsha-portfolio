import { useEffect, useRef } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#________";

export function useScramble<T extends HTMLElement = HTMLElement>(
  text: string,
  opts: { duration?: number; trigger?: "hover" | "mount" } = {},
) {
  const ref = useRef<T | null>(null);
  const rafRef = useRef<number | null>(null);
  const frameRef = useRef(0);
  const queueRef = useRef<
    { from: string; to: string; start: number; end: number; char?: string }[]
  >([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.textContent = text;

    const duration = opts.duration ?? 28;

    const update = () => {
      let output = "";
      let complete = 0;
      for (const entry of queueRef.current) {
        if (frameRef.current >= entry.end) {
          complete++;
          output += entry.to;
        } else if (frameRef.current >= entry.start) {
          if (!entry.char || Math.random() < 0.28) {
            entry.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          }
          output += `<span style="opacity:0.55;color:#ff6b35">${entry.char}</span>`;
        } else {
          output += entry.from;
        }
      }
      el.innerHTML = output;
      if (complete === queueRef.current.length) {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
        }
        rafRef.current = null;
        return;
      }
      frameRef.current++;
      rafRef.current = requestAnimationFrame(update);
    };

    const run = () => {
      const current = el.textContent ?? "";
      const length = Math.max(current.length, text.length);
      queueRef.current = [];
      for (let i = 0; i < length; i++) {
        const from = current[i] ?? "";
        const to = text[i] ?? "";
        const start = Math.floor(Math.random() * (duration * 0.4));
        const end = start + Math.floor(Math.random() * duration);
        queueRef.current.push({ from, to, start, end });
      }
      frameRef.current = 0;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    if ((opts.trigger ?? "hover") === "mount") {
      run();
      return () => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    el.addEventListener("pointerenter", run);
    return () => {
      el.removeEventListener("pointerenter", run);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text, opts.duration, opts.trigger]);

  return ref;
}
