export function StatusPill({ label = "Available · 2026" }: { label?: string }) {
  return (
    <div className="font-mono inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] tracking-widest text-white/80 backdrop-blur">
      <span className="relative inline-flex size-1.5">
        <span
          className="absolute inline-flex h-full w-full animate-breathe rounded-full"
          style={{ background: "#10b981" }}
        />
        <span
          className="relative inline-flex size-1.5 rounded-full"
          style={{ background: "#6ee7b7" }}
        />
      </span>
      {label}
    </div>
  );
}
