# Besongwisdom

Personal portfolio of **Besong Wisdom** (`WiseDev / BeWise`) — Software Engineer, Creative Technologist & Digital Solutions Developer based in Buea, Cameroon.

## Stack

- **Frontend:** Vite + React + TypeScript
- **Motion:** GSAP (`ScrollTrigger`, `Flip`) + Lenis smooth scroll
- **Backend Contact API:** Vercel Serverless Function (`api/contact.ts`) sending notifications to WhatsApp via [WiseWap](https://wisewap.xyz/)

## Local Development

```bash
npm install
npm run dev
```

*(To test `/api/contact` locally as Vercel serverless functions, run `npx vercel dev` with `.env.local`.)*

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

## Vercel Deployment & WiseWap WhatsApp Notifications

1. Import `Wisdom614/Besongwisdom` in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
2. Add these **server-side** Environment Variables in **Vercel Project Settings → Environment Variables** (do not prefix with `VITE_`):
   - `WISEWAP_API_KEY` — your `x-api-key` from [wisewap.xyz](https://wisewap.xyz/)
   - `WISEWAP_SESSION_ID` — your connected WiseWap session ID (default: `main`)
   - `WISEWAP_NOTIFY_PHONE` — WhatsApp number to receive alerts (default: `237671657357`)
3. Redeploy so `/api/contact` sends live WhatsApp alerts to your phone whenever someone submits the contact form.
