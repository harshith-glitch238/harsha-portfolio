import { useRef } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";

type Props = { name: string; tag: string; index: number };

export function SkillTile({ name, tag, index }: Props) {
  const ref = useMagnetic<HTMLDivElement>(0.2); // Reduced pull for a heavier, grounded feel
  const glowRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    if (glowRef.current) {
      // Significantly softer, wider gradient using your existing palette
      glowRef.current.style.background = `radial-gradient(250px circle at ${x}% ${y}%, rgba(255,107,53,0.08), transparent 60%)`;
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
      // Critical Adjustment: Swapped transition-all for targeted color updates to eliminate layout jitter
      className="group relative isolate cursor-none overflow-hidden rounded-md border border-white/[0.04] bg-white/[0.01] p-6 backdrop-blur-md transition-colors duration-500 hover:border-white/[0.1] hover:bg-white/[0.03]"
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700"
      />

      <div className="font-mono mb-6 flex items-center justify-between text-[10px] tracking-[0.2em] text-white/30">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className="inline-block size-1.5 rounded-full bg-white/10 transition-colors duration-500 group-hover:bg-[color:var(--orange)]" />
      </div>

      <div className="font-display text-white/90 text-xl lg:text-2xl font-medium tracking-tight">
        {name}
      </div>
      <div className="font-mono mt-2 text-[10px] tracking-[0.15em] text-white/40">{tag}</div>
    </div>
  );
}