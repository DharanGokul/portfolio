# Dharan Gokul R — Interactive Gravity Portfolio

Portfolio of **Dharan Gokul R** — UI/UX Designer · Product Designer · Front-End Developer (Coimbatore, India).

## Tech Stack
- **React 18 + TypeScript**, bundled with **Vite 5**
- **Three.js** — physics-driven sphere field that clusters in the hero, drops with gravity, forms a heart in the AI Lab and flies past the camera near the end of the page; spheres react to the cursor
- **Tailwind CSS** with Raleway, Space Grotesk, Inter and JetBrains Mono

## Structure
```
src/
  App.tsx               page state: scroll progress, scroll-spy, modal, drawer, photo, contact message
  data/content.ts       ALL portfolio copy (profile, projects, experience, skills, services…)
  data/tones.ts         colour class maps used by the content
  components/           GravityScene (Three.js), Loader, Header, StudioDrawer, CaseModal, Toast…
  sections/             Hero, WhatIDid, Projects, AiLab, Services, Experience, Contact
public/
  Dharan_Gokul_UIUX_Designer_Resume.pdf   served by the "CV ↓" buttons
  dharan-portrait.jpg                     your photo (add this file — a "DG" monogram shows until then)
```

To update text, edit `src/data/content.ts`; `**bold**` and `*italic*` markers are supported.

## Features
- Pre-roll loader, floating pill header with scroll-spy, mobile menu, smooth anchor scrolling
- Studio portrait with Close-Up / Half-Body crops and four colour-grading looks; visitors can swap the photo (saved in their browser)
- Photo & Theme drawer with four 3D sphere palettes
- 6 project case studies in a modal: Integra Balance AI, IAMS, ICS, Rigroutes, MADISON & ExhaleLending, Sportizee
- AI UX Lab before/after toggle, services/kits/mentorship tabs that prefill the contact form
- Contact form via Formspree with a mailto fallback

## Quick Start
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # type-check + production build
npm run preview
```

`portfolio.html` (with `assets/`) is the earlier standalone single-file version, kept for reference.
