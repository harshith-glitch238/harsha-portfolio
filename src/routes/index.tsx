import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SmoothScrollProvider } from "../components/fx/SmoothScrollProvider";
import { Grain } from "../components/fx/Grain";
import { Vignette } from "../components/fx/Vignette";
import { AmbientGlow } from "../components/fx/AmbientGlow";
import { Cursor } from "../components/fx/Cursor";
import { Preloader } from "../components/preloader/Preloader";
import { Nav } from "../components/nav/Nav";
import { Hero } from "../components/hero/Hero";
import { About } from "../components/about/About";
import { Skills } from "../components/skills/Skills";
import { Projects } from "../components/projects/Projects";
import { Experience } from "../components/experience/Experience";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  const [startKey, setStartKey] = useState(0);

  // Restart hero intro when preloader finishes
  useEffect(() => {
    if (ready) setStartKey((k) => k + 1);
  }, [ready]);

  return (
    <SmoothScrollProvider>
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Grain />
      <Vignette />
      <AmbientGlow />
      <Nav />

      <main className="relative z-[5]">
        <Hero startKey={startKey} />

        {/* Phase-2 placeholders so nav links scroll smoothly */}
        <About />
        <Projects />
        <Skills />
        <Experience />
        <SectionPlaceholder id="contact" title="05 — Contact" />
      </main>
    </SmoothScrollProvider>
  );
}

function SectionPlaceholder({ id, title }: { id: string; title: string }) {
  return (
    <section
      id={id}
      className="relative flex min-h-[80vh] items-center border-t border-white/5 px-6 lg:px-10"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="font-mono mb-6 text-[11px] tracking-[0.3em] text-white/40">
          {title}
        </div>
        <h2
          className="font-display max-w-3xl text-white/85"
          style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)", letterSpacing: "-0.03em", lineHeight: 0.95 }}
        >
          Coming next — <span className="text-grad">{title.split("—")[1]?.trim()}</span> built on the same motion system.
        </h2>
      </div>
    </section>
  );
}
