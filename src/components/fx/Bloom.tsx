/**
 * Soft bloom highlight — top-of-page glow that simulates lens bloom around
 * the cinematic stage. Pure CSS, fixed, behind content.
 */
export function Bloom() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        className="absolute -top-[30vh] left-1/2 h-[70vh] w-[120vw] -translate-x-1/2 rounded-[100%]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,107,53,0.18), rgba(232,0,45,0.08) 35%, transparent 70%)",
          filter: "blur(40px)",
          mixBlendMode: "screen",
        }}
      />
      <div
        className="absolute -bottom-[20vh] left-1/2 h-[40vh] w-[100vw] -translate-x-1/2 rounded-[100%]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(232,0,45,0.10), transparent 70%)",
          filter: "blur(60px)",
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}