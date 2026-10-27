# Dharan Gokul R — Interactive Gravity Portfolio

Portfolio of **Dharan Gokul R** — UI/UX Designer · Product Designer · Front-End Developer (Coimbatore, India).

## Tech Stack
- **React 18 + TypeScript**, bundled with **Vite 5**
- **Three.js** — physics-driven sphere field that clusters in the hero, drops with gravity, forms a heart in the AI Lab and flies past the camera near the end of the page; spheres react to the cursor
- **Lenis** inertial smooth scrolling + a custom scroll-linked "cinematic" layer
- **Tailwind CSS** with Raleway, Space Grotesk, Inter and JetBrains Mono

## Structure
```
src/
  App.tsx               page state: scroll progress, scroll-spy, modal, drawer, contact message
  hooks/useCinematicScroll.ts   smooth scroll, depth reveals, hero parallax, letterbox/vignette
  data/content.ts       ALL portfolio copy (profile, projects, experience, skills, services…)
  data/tones.ts         colour class maps used by the content
  components/           GravityScene (Three.js), CinemaOverlay, Loader, Header, StudioDrawer, CaseModal, Monogram…
  sections/             Hero, WhatIDid, Projects, AiLab, Services, Experience, Contact
  lib/sendForm.ts       delivers contact + résumé-gate submissions
public/
  Dharan_Gokul_UIUX_Designer_Resume.pdf   served by the "CV ↓" buttons
```

To update text, edit `src/data/content.ts`; `**bold**` and `*italic*` markers are supported.

## Features
- Pre-roll loader, floating pill header with scroll-spy, mobile menu, smooth anchor scrolling
- Cinematic scrolling: smooth inertia, sections rise into focus with depth and recede as they leave, hero dolly-out parallax,
  letterbox bars + vignette that open with scroll speed, camera roll / lens breathing in the 3D scene, and a scene HUD
  (all disabled for visitors who prefer reduced motion)
- "DG" monogram identity (no profile photos)
- Theme drawer with four 3D sphere palettes
- 6 project case studies in a modal: Integra Balance AI, IAMS, ICS, Rigroutes, MADISON & ExhaleLending, Sportizee
- AI UX Lab before/after toggle, services/kits/mentorship tabs that prefill the contact form
- Contact form and a résumé download gate (name, email, company, reason) — both emailed to Dharan; returning visitors download directly

## Forms setup (one time)
Forms are delivered by [FormSubmit](https://formsubmit.co) to the email in `src/data/content.ts` — no account needed.
The **first** submission from the live site sends an activation email to that inbox: click **Activate Form**, and every later
contact message and résumé request arrives as an email. To use Formspree instead, create a form there and add
`VITE_FORM_ENDPOINT=https://formspree.io/f/<your-form-id>` to a `.env` file (and to your host's environment variables).

## Quick Start
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # type-check + production build
npm run preview
```

`portfolio.html` (with `assets/`) is the earlier standalone single-file version, kept for reference.
