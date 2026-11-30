# dharangokul.design — Portfolio of Dharan Gokul R

Senior Product Designer · AI & SaaS UX · Design Engineer (Coimbatore, India).

## Design system
Monochrome editorial: paper `#F4F4F2`, ink `#0A0A0A`, dashed Swiss grid lines.
Type: **Josefin Sans** for the name / wordmark, **Comfortaa** for headings, **Poppins** for content and buttons,
**Roboto** for small uppercase labels.
Signature pieces: the grid poster hero, wave section edges (`WaveEdge`), "phone-card" frames with a notch tab
(`PhoneCard`), the "noun" definition, a profile card, dot carousels with a SWIPE pill, code-drawn project
interfaces (`ProjectVisual`) and B&W photography.

## Tech Stack
- **React 18 + TypeScript**, bundled with **Vite 5**, styled with **Tailwind CSS**
- **Three.js** — monochrome chrome / black / pearl / glass sphere cluster inside a card (`ChromeSpheres`), pointer-reactive, paused off-screen
- **Lenis** inertial smooth scrolling + a scroll-linked "cinematic" layer (depth reveals, hero parallax, letterbox + vignette)

## Structure
```
src/
  App.tsx                       page state: scroll-spy, case modal, contact message
  data/content.ts               ALL copy (profile, poster notes, projects, impact, process, services, career…)
  hooks/useCinematicScroll.ts   smooth scroll, depth reveals, hero parallax, letterbox/vignette
  lib/sendForm.ts               posts the contact form to Netlify Forms
  components/                   PhoneCard, Carousel, ChromeSpheres, Header, Loader, CaseModal, Icons…
  sections/                     Hero, About, Approach, Work, Impact, Process, Services, Experience, Contact, Footer
public/
  images/dharan-portrait.webp, dharan-full.webp   B&W editorial crops of the studio photo
```

To update text, edit `src/data/content.ts`; `**bold**` and `*italic*` markers are supported.
The wordmark lives in `PROFILE.wordmark`.

## Résumé
`public/Dharan_Gokul_R_Resume.pdf` is linked from every Resume button (header, mobile menu, hero, Career) as a direct
download. To update it, replace that file with a new PDF of the same name.

## Contact form (Netlify Forms)
The contact form is a Netlify Form named `contact` (fields: name, email, topic, message, honeypot `bot-field`).
React posts it URL-encoded to `/`; a hidden static copy in `index.html` lets Netlify detect it at build time.
Keep the two in sync if you add fields. One-time setup in the Netlify dashboard:
**Project configuration → Forms → Enable form detection**, redeploy, then add an email notification under
**Forms → Form notifications** so messages land in your inbox.

## Services section
Hidden while job-hunting: set `SHOW_SERVICES = true` in `src/data/content.ts` to bring back the section and its nav item
(section numbers update automatically).

## Quick Start
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # type-check + production build
npm run preview
```

`portfolio.html` (with `assets/`) is the earlier standalone single-file version, kept for reference.
