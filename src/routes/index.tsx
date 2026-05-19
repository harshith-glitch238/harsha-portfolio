import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SmoothScrollProvider } from "../components/fx/SmoothScrollProvider";
import { Grain } from "../components/fx/Grain";
import { Vignette } from "../components/fx/Vignette";
import { AmbientGlow } from "../components/fx/AmbientGlow";
import { MeshBackground } from "../components/fx/MeshBackground";
import { Bloom } from "../components/fx/Bloom";
import { Cursor } from "../components/fx/Cursor";
import { Preloader } from "../components/preloader/Preloader";
import { Nav } from "../components/nav/Nav";
import { Hero } from "../components/hero/Hero";
import { About } from "../components/about/About";
import { Skills } from "../components/skills/Skills";
import { Projects } from "../components/projects/Projects";
import { Experience } from "../components/experience/Experience";
import { Contact } from "../components/contact/Contact";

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
      <MeshBackground />
      <AmbientGlow />
      <Bloom />
      <Grain />
      <Vignette />
      <Nav />

      <main className="relative z-[5]">
        <Hero startKey={startKey} />

        {/* Phase-2 placeholders so nav links scroll smoothly */}
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </SmoothScrollProvider>
  );
}
