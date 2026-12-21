# Owlleeve — Olivia Oktaviani Portfolio

A personal developer portfolio for **Olivia Oktaviani**, Informatics undergraduate at Universitas Diponegoro (Semarang, Indonesia). Built with a **pastel celestial & orbital** visual identity, featuring the original **Owlleeve** cosmic owl mascot, an interactive 2.5D orbital project showcase, editorial section atmospheres, and CV-verified project, internship, competition, and technical skill records.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (custom pastel design tokens: warm cream `#FFF9EF`, lavender `#C8B6F0`, soft pink `#F5B8C8`, peach `#FFB99E`, butter yellow `#FFE59A`, mint `#B8DDC5`, deep plum `#382C43`)
- **Typography**: `Fredoka` (display) & `Plus Jakarta Sans` (body)
- **Motion & Interaction**: GSAP, Lenis smooth scrolling, native `IntersectionObserver`, and isolated `requestAnimationFrame` DOM transforms for the orbital system
- **Icons**: Lucide React + custom inline SVG celestial & brand icons

## Key Features

- **Hero & About**: Editorial introduction with interactive cosmic owl mascot, Education card (`S1 Informatika UNDIP, Jul 2024 – Expected Jul 2028`), and core engineering focus areas.
- **Interactive 2.5D Orbital Projects Showcase**:
  - Four team projects (**TandaIU**, **Ruvana**, **FuriosaRacing**, **BPI Challenge 2017 Analyzer**) orbiting along tilted elliptical tracks with post-rotation screen-space depth layering (back/front arc splitting).
  - Isolated `requestAnimationFrame` DOM transforms (no per-frame React re-renders), drag-to-rotate interaction, Pause/Play control, per-planet hover pause, and `prefers-reduced-motion` support.
  - Dual viewing modes: **Orbit** (interactive constellation) and **Showcase** (editorial index).
  - **Accessible Project Detail Modal**: Opens on planet click with deep-link support (`#work/<id>`), keyboard focus trap (`Tab` / `Shift+Tab`), `Escape` and backdrop close, `← / →` project navigation, scroll lock, focus restoration back to the selected planet, and a ready-to-use visual preview slot.
- **Experience, Competitions & Organizations**: Interactive 3-tab showcase covering the **DPUPK UNDIP Software Developer Internship** (with 4 selectable projects: `SKP-DPUPK`, `Board-Game`, `ZeroLib`, `Penerbitan Buku`), national competitions (**GEMASTIK XIX**, **JOINTS UGM**, **IFEST UNPAD**), and campus organizations.
- **Skills, Certifications & Languages**: Category-filterable technical stack across 6 groups, flowing tech marquee, **Oracle & Cisco Certifications**, and **Indonesian / English** proficiency strip.
- **Contact & Footer**: Deep starry plum closing section with clickable Email (`oliviaoktaviani10@gmail.com`) and GitHub (`github.com/owlleeve`) links.

## Run Locally

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Project Structure

```text
public/
  illustrations/          Cosmic owl mascot illustrations (transparent PNGs)
  owlleeve-logo.png       Primary navbar & footer mascot logo
  favicon-*.png / .ico    Transparent owl favicons (16x16, 32x32, 48x48, 180x180)
src/
  components/
    layout/               Header, MenuOverlay, Footer
    projects/             OrbitGallery, ProjectOrbitArtifact, ProjectDetail, ProjectList, ModeToggle
    ui/                   OwlLogo, InteractiveOwl, EditorialDecor, SectionTransition, Reveal, ScrollProgress
  data/                   CV-aligned content (site.ts, projects.ts, experience.ts, skills.ts)
  hooks/                  Media queries, reduced motion, ambient sound
  lib/                    GSAP setup & Lenis smooth-scroll helpers
  sections/               Hero, About, Works, Experience, Skills, Contact
  types/                  Shared TypeScript interfaces
```

## Updating Content & Adding Project Screenshots

All portfolio data lives in `src/data/`:

- `src/data/site.ts` — personal bio, education, focus areas, and contact links.
- `src/data/projects.ts` — project metadata, personal contributions, tech stack, repository/demo links, and optional `preview.src` paths.
- `src/data/experience.ts` — internship, selected internship projects, competitions, and organizations.
- `src/data/skills.ts` — 6 technical skill categories, certifications, and languages.

To attach real project screenshots to the detail modal, place image files in `public/projects/` (for example `public/projects/tandaiu.png`) and set `preview.src` on the matching entry in `src/data/projects.ts`.
