# Besongwisdom

Personal portfolio of **Besong Wisdom** (`WiseDev / BeWise`) — Software Engineer, Creative Technologist & Digital Solutions Developer based in Buea, Cameroon.

## Stack

- **Framework:** Vite + React + TypeScript
- **Motion:** GSAP (`ScrollTrigger`, `Flip`) + Lenis smooth scroll
- **Design System:** Pitch Black (`#060607`), Archival Bone (`#EAE6DC`), and surgical Acid Sulfur (`#D9FF00`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Configuration & Assets

- **Profile, Contact & Social Links:** Edit `src/data/profile.ts`
- **Projects:** Edit `src/data/projects.ts` (`WiseWap`, `Krenox`, `TaskFlow`)
- **Portraits:** `public/assets/portraits/portrait-hero.jpg`, `portrait-story.jpg`, `portrait-closing.jpg`
- **Optional Project Screenshots:** `public/assets/projects/<project>-main.jpg` and `<project>-detail.jpg`

## Vercel Deployment & Contact Form Delivery

1. Import this repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
2. Add **one** environment variable in Vercel Project Settings (or `.env` locally) to enable in-page email delivery to `engineerbesong@gmail.com`:
   - `VITE_WEB3FORMS_ACCESS_KEY` *(from [web3forms.com](https://web3forms.com))*, **or**
   - `VITE_FORMSPREE_ENDPOINT` *(from [formspree.io](https://formspree.io))*
