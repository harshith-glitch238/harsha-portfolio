# Harshith Gampa — Cinematic Portfolio (Full Site Plan)

A single-page, dark, F1-inspired cinematic portfolio with a cohesive motion system. Built on **Vite + React + TypeScript** (Lovable doesn't run Next.js; same component code, same libraries, no SSR needed for a portfolio).

Implementation is phased so we can validate motion quality at each step before adding more. Each phase preserves the design tokens, easing language, and animation utilities established in Phase 0.

---

## Stack

- Vite + React + TypeScript
- Tailwind CSS (custom tokens + utilities)
- GSAP + ScrollTrigger + Observer (primary motion system; SplitText replicated with a small custom splitter to avoid the paid plugin)
- Lenis (smooth inertia scroll, wired to GSAP ticker)
- Three.js via `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing` (Bloom, subtle DOF)
- `lottie-react` (used only where a Lottie genuinely beats CSS/SVG)
- Framer Motion — micro UI states only (button presses, focus rings)

## Design tokens (locked)

```text
bg base       #06060c     bg secondary  #0a0a0f
hero dark     #0d0005     deep maroon   #1a0008
accent red    #e8002d     accent orange #ff6b35     accent gold #ffd700
text          #ffffff     status green  #10b981 / #6ee7b7
signature gradient  linear-gradient(135deg, #e8002d, #ff6b35, #ffd700)
```

Typography: **Clash Display** (H1/H2 editorial), **General Sans** (body), **JetBrains Mono** (meta/labels). Loaded via Fontshare. Large display sizes, tight tracking on headings, generous leading on body.

Global easings (one language across the whole site):

```text
expoOut   cubic-bezier(0.16, 1, 0.3, 1)
power4Out cubic-bezier(0.22, 1, 0.36, 1)
swift     cubic-bezier(0.65, 0, 0.35, 1)
```

---

## Phase 0 — Foundation & motion plumbing

- `index.css` + `tailwind.config.ts` — tokens, gradient utility, font stacks, easing vars, spacing/typography scale
- `src/lib/lenis.ts` — Lenis singleton, hooked to `gsap.ticker` and ScrollTrigger
- `src/lib/motion.ts` — central easing/duration constants and stagger presets (single source of truth)
- `src/lib/splitText.ts` — lightweight char/line splitter (wraps each glyph in `<span>` with mask parent) — free alternative to GSAP SplitText
- `src/hooks/useIsoLayoutEffect.ts`
- `src/hooks/useGsapContext.ts` — scoped `gsap.context` with auto-cleanup
- `src/hooks/useMagnetic.ts` — magnetic-hover physics (configurable strength/falloff)
- `src/hooks/useRevealOnScroll.ts` — ScrollTrigger-based reveal w/ batched stagger
- `src/components/fx/SmoothScrollProvider.tsx`
- `src/components/fx/Grain.tsx` — fixed SVG noise overlay (~3% opacity)
- `src/components/fx/Vignette.tsx` — corner falloff
- `src/components/fx/Cursor.tsx` — custom blended cursor: dot + lagging ring, magnetic snap, contextual states (`default | hover | view | drag`), optional hover label
- `src/components/fx/AmbientGlow.tsx` — slow-drifting radial gradient blobs behind sections
- `src/App.tsx` — single-page shell; registers ScrollTrigger; mounts providers in order: Lenis → Cursor → Grain → Vignette → Page

Quality rule baked into utilities: every animated element uses `transform`/`opacity` only (GPU); ScrollTriggers use `invalidateOnRefresh` + `fastScrollEnd`; `prefers-reduced-motion` disables non-essential motion globally.

---

## Phase 1 — Preloader

`src/components/preloader/Preloader.tsx`

- Full-bleed `#06060c` panel, grain overlay, soft red→orange radial bloom drifting
- Top-left mono label: `HARSHITH GAMPA / PORTFOLIO ’26`
- Center: large mono percentage `00 → 100`, tabular-nums, counted by a GSAP tween (eased, not linear) tied to actual asset/font load progress (fonts via `document.fonts.ready`, images via `Promise.all`, min duration 1.6s so it never flashes)
- Below: rotating word mask — `INITIALIZING / CALIBRATING / RENDERING / READY` (each line masked, swap with y-clip)
- Exit timeline (GSAP):
  1. Counter snaps to 100, holds 200ms
  2. Two horizontal panels (top/bottom) split apart from center (clip-path, expoOut, 1.1s)
  3. Simultaneously the Hero behind it blur-to-sharp (`filter: blur(24px) → 0`) and scale (1.04 → 1)
  4. Preloader DOM unmounts, Hero intro timeline starts seamlessly

Result: a single continuous motion from load to hero — no "page appears" cut.

---

## Phase 2 — Navigation

`src/components/nav/Nav.tsx`

- Fixed top bar: `HG` monogram (magnetic), section links (About / Work / Skills / Experience / Contact), live status pill ("Available · 2026" with `#10b981` dot, soft breathing pulse)
- Scroll-reactive: after 80px, shrinks height + adds `backdrop-blur` + thin gradient hairline border
- Active section indicator: tiny gradient bar slides under the current section link (ScrollTrigger drives it)
- Mobile: hamburger opens a full-screen panel with staggered link reveal + ambient glow

---

## Phase 3 — Hero

Files: `Hero.tsx`, `HeroScene.tsx`, `HeroCopy.tsx`, `HeroMarquee.tsx`, `HeroMeta.tsx`

- **Three.js scene** (`HeroScene.tsx`): an icosahedron with a custom distortion shader tinted by the signature gradient, surrounded by a sparse particle field. Slow auto-rotation. `pointermove` adds a damped camera-tilt parallax (lerped, never 1:1). Postprocessing: subtle Bloom + faint chromatic aberration. DPR clamped to `[1, 1.5]`. Disabled / replaced with static gradient on mobile and on `prefers-reduced-motion`.
- **Copy** (`HeroCopy.tsx`):
  - Eyebrow `[ HYD · CS ENGINEERING · 2026 ]`
  - H1 **Harshith Gampa** — char-mask reveal, 0.04s stagger, expoOut
  - Subline: "Frontend engineer & AI builder crafting high-performance web experiences."
  - CTAs: "View Work" (gradient fill, magnetic, ripple on press) + "Get in touch" (ghost, magnetic, animated underline)
- **Marquee** (`HeroMarquee.tsx`): infinite ticker — `PYTHON · C · C++ · JAVA · JAVASCRIPT · REACT · THREE.JS · MYSQL · MONGODB` — velocity-reactive (scroll speed nudges marquee speed)
- **Meta** (`HeroMeta.tsx`): bottom-left scroll cue (animated chevron + "SCROLL"); bottom-right live Hyderabad time (updates each second, mono, tabular-nums)
- **Intro timeline** (runs once on preloader exit): gradient bloom → nav slide-in → eyebrow → H1 glyph stagger → subline mask → CTAs lift → scene fade → marquee + meta
- **Pin on scroll** (~80vh): H1 scales subtly, scene parallaxes deeper, copy lifts and blurs as next section reveals beneath

---

## Phase 4 — About (editorial)

`src/components/about/About.tsx` + `AboutStats.tsx` + `AboutImage.tsx`

- Split layout: left = portrait in animated mask (clip-path reveal on scroll, slight Ken Burns); right = editorial copy
- Pinned section: as the user scrolls, paragraphs swap with kinetic word reveals; portrait subtly zooms; a vertical mono caption ("01 — ABOUT") tracks scroll progress
- Stats row at bottom (counters animate when in view): `18 yrs · 9 languages · ∞ curiosity` (kept honest — no fake "50+ clients" startup language)
- Floating mono UI cards (depth-shadowed, very slight parallax) annotate the portrait with `STACK`, `BASED IN HYD`, `OPEN TO WORK`
- Progressive blur sharpening on first reveal

---

## Phase 5 — Skills

`src/components/skills/Skills.tsx` + `SkillOrb.tsx` + `SkillsMarquee.tsx`

- Left column: editorial heading + short paragraph
- Right column: a small Three.js scene — slowly orbiting tech glyphs (Python, C/C++, Java, JS, React, Three.js, MySQL, MongoDB) on an invisible sphere; magnetic to cursor with damped attraction; hovering an orb scales it and shows a glass-panel label with a one-line capability
- Below the columns: a slow gradient-edge marquee of stack names (different speed than Hero marquee for layered motion)
- All driven by velocity-aware ScrollTrigger so motion feels alive even at rest

---

## Phase 6 — Projects (case-study format)

`src/components/projects/Projects.tsx`, `ProjectCard.tsx`, `ProjectDetail.tsx`

- Horizontal pinned scroller: vertical scroll translates a horizontal track of 4–6 project panels (each ~100vw)
- Each panel: large project image left, editorial meta right (`01 / VELOCITY` index, title, one-line problem, tech chips, "live" + "github" magnetic links, key features, measurable outcome)
- Cursor morphs to `VIEW` label inside project hit area; image has subtle hover distortion (displacement-map shader on a plane, kept cheap)
- Animated gradient border traces the active panel; inactive panels desaturate slightly
- Click expands the panel into a fullscreen detail overlay: image scales, background blurs, copy sequences in — closes with the inverse choreography

Realistic placeholder projects (we'll wire real content when you provide it):

1. **Velocity** — premium typing speed app w/ analytics (React, Web Workers)
2. **Lumen** — AI productivity copilot (Next-style API patterns, OpenAI)
3. **Cadence** — habit & decision tracker (offline-first, IndexedDB)
4. **Atlas** — developer SaaS dashboard (charts, command palette)
5. **Orbit** — 3D portfolio experiment (Three.js, GLSL)
6. **Pulse** — AI-driven data viz tool (D3 + ML inference)

---

## Phase 7 — Experience / Timeline

`src/components/timeline/Timeline.tsx`

- Vertical pinned section; a gradient progress line draws as the user scrolls (ScrollTrigger scrub)
- Staggered cards (year · role · place · 2-line note) reveal alongside the line; active card glows softly with gradient hairline border
- Mono year labels with tabular-nums; subtle parallax on card meta

---

## Phase 8 — Contact

`src/components/contact/Contact.tsx`

- Minimal split: left = oversized invitation ("Let's build something cinematic."), right = form (name, email, message)
- Inputs: no boxes — only an animated gradient underline that draws on focus; label floats with mask transition
- Submit: magnetic gradient button with ripple physics; success state morphs the button into a checkmark with a soft bloom and reveals a thank-you line
- Ambient: slow drifting particles in the background (very sparse, low opacity)
- Footer row: email, GitHub, LinkedIn (magnetic), local time, "© 2026 Harshith Gampa"

(Form submission stays frontend-only unless you ask for Lovable Cloud — then we add a `contact_messages` table + edge function.)

---

## Global motion system (applies across all phases)

- **Single Lenis instance** drives scroll; GSAP ticker is the source of truth (`lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add((time) => lenis.raf(time * 1000))`, `gsap.ticker.lagSmoothing(0)`)
- **Section transitions** share continuity: outgoing copy lifts + blurs while incoming reveals from a mask — no hard cuts
- **Velocity-aware** marquees and parallax (read `lenis.velocity`)
- **Reduced motion**: all decorative motion disabled, Three.js scenes swap for static gradient stills, Lenis falls back to native scroll
- **Cleanup**: every component uses `useGsapContext` → no orphan ScrollTriggers on unmount

## Microinteractions library (used throughout)

- Magnetic hover (CTAs, nav, social, project links)
- Text scramble on hover (project titles, nav)
- Animated underline tracking (links)
- Button ripple (CTAs)
- Soft glow pulse (status dot, active nav indicator)
- Breathing animation (scroll cue chevron)
- Cursor lag + contextual labels

## Performance budget

- Lighthouse Performance ≥ 85 on desktop
- Three.js: DPR ≤ 1.5, one scene visible at a time (Hero scene unmounts when scrolled past), instanced meshes, no postprocessing on mobile
- Code-split heavy sections via `React.lazy` (Projects, Skills 3D, Contact)
- Images: AVIF/WebP, `loading="lazy"`, `decoding="async"`
- Fonts: `font-display: swap`, preloaded display weight only
- No layout-thrashing animations — `transform`/`opacity`/`filter` only

## Folder structure

```text
src/
  App.tsx
  main.tsx
  index.css
  lib/         lenis.ts  motion.ts  splitText.ts  three/
  hooks/       useGsapContext.ts  useMagnetic.ts  useRevealOnScroll.ts  ...
  components/
    fx/        SmoothScrollProvider  Cursor  Grain  Vignette  AmbientGlow
    preloader/ Preloader
    nav/       Nav
    hero/      Hero  HeroScene  HeroCopy  HeroMarquee  HeroMeta
    about/     About  AboutStats  AboutImage
    skills/    Skills  SkillOrb  SkillsMarquee
    projects/  Projects  ProjectCard  ProjectDetail
    timeline/  Timeline
    contact/   Contact  ContactForm
    ui/        MagneticButton  GradientButton  GhostButton  StatusPill
  data/        projects.ts  timeline.ts  skills.ts
  assets/      (generated portrait, project stills)
```

---

## Build order (what I'll ship per turn, so you can review motion early)

1. **Foundation + Preloader + Hero** — the moment-of-truth. Validate the motion language here before anything else.
2. **Nav + About** — cements section-to-section continuity.
3. **Skills + Projects (horizontal scroller)** — the heaviest motion work.
4. **Timeline + Contact + Footer** — completes the page.
5. **Polish pass** — micro-tuning timings, reduced-motion audit, performance profiling, final slop-sweep.

Approve this and I'll start with step 1.
