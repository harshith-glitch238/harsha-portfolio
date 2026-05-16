export function AmbientGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -top-1/4 -left-1/4 size-[60vmax] rounded-full blur-3xl opacity-[0.35] animate-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(232,0,45,0.55), transparent 60%)",
        }}
      />
      <div
        className="absolute -bottom-1/3 -right-1/4 size-[55vmax] rounded-full blur-3xl opacity-[0.25] animate-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(255,107,53,0.45), transparent 65%)",
          animationDelay: "-9s",
        }}
      />
    </div>
  );
}