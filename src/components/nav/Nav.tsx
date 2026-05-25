import { useEffect, useRef, useState } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";
import { useScramble } from "../../hooks/useScramble";
import { StatusPill } from "../ui-cinema/StatusPill";
import { getLenis } from "../../lib/lenis";

const links = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function Nav() {
  const monoRef = useMagnetic<HTMLAnchorElement>(0.2);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      ref={navRef}
      className="fixed inset-x-0 top-0 z-[80] transition-all duration-500"
      style={{
        paddingTop: scrolled ? "0.6rem" : "1.4rem",
        paddingBottom: scrolled ? "0.6rem" : "1.4rem",
        backgroundColor: scrolled ? "rgba(6,6,12,0.65)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 lg:px-10">
        <a
          ref={monoRef}
          href="#top"
          data-cursor="hover"
          onClick={(e) => {
            e.preventDefault();
            getLenis()?.scrollTo(0, { duration: 1.4 });
          }}
          className="font-display text-[22px] font-semibold tracking-tight text-white"
        >
          HG<span className="text-grad">.</span>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink key={l.id} {...l} onSelect={scrollTo} />
          ))}
        </nav>

        <div className="hidden md:block">
          <StatusPill />
        </div>
      </div>
    </header>
  );
}

function NavLink({
  label,
  id,
  onSelect,
}: {
  label: string;
  id: string;
  onSelect: (id: string) => void;
}) {
  const ref = useMagnetic<HTMLButtonElement>(0.18);
  const labelRef = useScramble<HTMLSpanElement>(label, { duration: 22 });
  return (
    <button
      ref={ref}
      data-cursor="hover"
      onClick={() => onSelect(id)}
      className="font-mono group relative px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white"
    >
      <span ref={labelRef}>{label}</span>
      <span className="pointer-events-none absolute inset-x-3 -bottom-px h-px origin-left scale-x-0 bg-grad transition-transform duration-500 group-hover:scale-x-100" />
    </button>
  );
}
