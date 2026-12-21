# Olivia Oktaviani — Portfolio

An immersive, motion-driven portfolio built with React, Vite, TypeScript, Tailwind
CSS, GSAP, Lenis, and Lucide. The design direction is near-black and typographic:
full-screen compositions, a spatial project spiral, oversized type, and a restrained
lime accent.

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm run typecheck
npm run build
npm run preview
```

## Experience

- **Opening screen** — enter with or without ambient sound. Sound is off until the
  visitor chooses it and can be toggled from the header or menu.
- **Hero** — full-screen identity composition with orbital motion, scroll parallax,
  and pointer drift.
- **Works** — the central feature, with two working modes:
  - **Spiral** — scroll-driven 3D composition on desktop; a swipeable horizontal
    gallery on touch devices and with reduced motion.
  - **List** — large-type index with category, year, technology, and a hover preview.
  - Selecting any project opens a detail view with stack, links, and previous/next
    navigation. Deep links such as `/#work/pavana` work directly.
- **Navigation** — a menu button opens a full-screen overlay with oversized links.
- **About / Experience / Skills / Contact** — editorial dark sections using only
  verified information.

## Structure

```
src/
  components/
    layout/       Header, MenuOverlay, Footer
    projects/     SpiralGallery, ProjectList, ProjectDetail, ModeToggle
    ui/           Intro, CustomCursor, Reveal, Marquee, ProjectArtwork, ...
  data/           Editable portfolio content
  hooks/          Media queries, ambient sound, local time
  lib/            GSAP setup, Lenis smooth-scroll helpers
  sections/       Hero, Works, About, Experience, Skills, Contact
  types/          Shared TypeScript types
  App.tsx
  index.css
  main.tsx
```

## Editing content

All copy lives in `src/data/`:

- `site.ts` — identity, hero/about/contact copy, navigation, social links.
- `projects.ts` — project list, tags, links, artwork variant, notes.
- `experience.ts` — timeline entries.
- `skills.ts` — skill groups.

### Placeholders

Two contact links are intentionally unset because no verified details were
available:

- `site.links.linkedin`
- `site.links.email`

They render as clearly labelled, inactive placeholders. Add the real values in
`src/data/site.ts` and both become active links.

Unconfirmed project stacks, years, and links render as explicit placeholders
instead of invented information. Update `projects.ts` as case studies are
documented. Experience dates are only shown when known; otherwise the timeline
marks them as pending.

## Motion and accessibility

- GSAP + ScrollTrigger drive the spiral, reveals, and section transitions; Lenis
  provides smooth scrolling (disabled when reduced motion is requested).
- `prefers-reduced-motion` disables the spatial spiral in favour of a static grid,
  skips entrance animations, and removes smooth scrolling.
- Menus and project details trap focus, close with `Escape`, and restore focus.

## Assets

- Favicon: `public/favicon.svg`
- Social preview: `public/og-image.svg`
- Fonts are self-hosted through Fontsource (Inter Tight).
- Project previews are original abstract SVG illustrations; no stock imagery is
  used.
