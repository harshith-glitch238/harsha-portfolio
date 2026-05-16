import { useRef } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";

type Props = { name: string; tag: string; index: number };

export function SkillTile({ name, tag, index }: Props) {
  const ref = useMagnetic<HTMLDivElement>(0.35);
  const glowRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    if (glowRef.current) {
      glowRef.current.style.background = `radial-gradient(180px 180px at ${x}% ${y}%, rgba(232,0,45,0.35), rgba(255,107,53,0.15) 40%, transparent 70%)`;
      glowRef.current.style.opacity = "1";
    }
  };
  const onLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={ref}
      data-tile
      data-cursor="hover"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative isolate cursor-none overflow-hidden rounded-sm border border-white/10 bg-[color:var(--ink-2)]/50 p-4 backdrop-blur-sm transition-colors duration-500 hover:border-[color:var(--red)]/40"
      style={{ transitionTimingFunction: "var(--ease-expo)" }}
    >
      {/* Cursor-tracked glow */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
      />
      {/* Corner ticks */}
      <span aria-hidden className="absolute left-1.5 top-1.5 size-2 border-l border-t border-[color:var(--red)]/50" />
      <span aria-hidden className="absolute right-1.5 bottom-1.5 size-2 border-b border-r border-[color:var(--gold)]/50" />

      <div className="font-mono mb-3 flex items-center justify-between text-[8px] tracking-[0.35em] text-white/40">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="inline-block size-1 rounded-full bg-[color:var(--orange)]/80 transition-all duration-500 group-hover:bg-[color:var(--red)] group-hover:shadow-[0_0_10px_rgba(232,0,45,0.9)]" />
      </div>
      <div
        className="font-display text-white"
        style={{ fontSize: "clamp(1rem, 1.6vw, 1.4rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
      >
        {name}
      </div>
      <div className="font-mono mt-2 text-[9px] tracking-[0.3em] text-white/45">{tag}</div>
    </div>
  );
}
