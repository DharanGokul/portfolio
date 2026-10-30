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
  App.tsx                       page state: scroll-spy, case modal, résumé request, contact message
  data/content.ts               ALL copy (profile, poster notes, projects, impact, process, services, career…)
  hooks/useCinematicScroll.ts   smooth scroll, depth reveals, hero parallax, letterbox/vignette
  lib/sendForm.ts               emails contact + résumé-request submissions
  components/                   PhoneCard, Carousel, ChromeSpheres, Header, Loader, CaseModal, ResumeRequest, Icons…
  sections/                     Hero, About, Approach, Work, Impact, Process, Services, Experience, Contact, Footer
public/
  images/dharan-portrait.webp, dharan-full.webp   B&W editorial crops of the studio photo
```

To update text, edit `src/data/content.ts`; `**bold**` and `*italic*` markers are supported.
The wordmark lives in `PROFILE.wordmark`.

## Forms
Every form is emailed — nothing is downloadable. The résumé (which contains a phone number) is **not** on the site:
visitors request it, the request lands in the inbox, and Dharan replies with the PDF personally.

### Setup (one time)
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
