import { createFileRoute } from "@tanstack/react-router";
import { lazy, useEffect, useState } from "react";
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
import { LazySection } from "../components/util/LazySection";

// Code-split below-the-fold sections; each is mounted only when its
// placeholder scrolls near the viewport. Cuts initial JS substantially.
const About = lazy(() => import("../components/about/About").then((m) => ({ default: m.About })));
const Projects = lazy(() =>
  import("../components/projects/Projects").then((m) => ({ default: m.Projects })),
);
const Skills = lazy(() =>
  import("../components/skills/Skills").then((m) => ({ default: m.Skills })),
);
const Experience = lazy(() =>
  import("../components/experience/Experience").then((m) => ({ default: m.Experience })),
);
const Contact = lazy(() =>
  import("../components/contact/Contact").then((m) => ({ default: m.Contact })),
);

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

        <LazySection load={About} />
        <LazySection load={Projects} minHeight="120vh" />
        <LazySection load={Skills} />
        <LazySection load={Experience} />
        <LazySection load={Contact} />
      </main>
    </SmoothScrollProvider>
  );
}
