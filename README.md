# BEPROMPTER Interactive Portfolio

A standalone React + Vite portfolio with a cinematic, horizontal project-presentation experience and direct project URLs.

## Included

- `/work` — project index
- `/work/veer-elegance` — VEER ELEGANCE project board with supplied desktop and mobile screenshots
- `/work/kvatam` — Kvatam & Co project board with supplied desktop and mobile screenshots
- Direct routes prepared for UP& AWAY, HSK Builders, Aaroh, Advait Clinic and BEPROMPTER AI
- Project-specific visual compositions that retain each website's own visual character
- Previous / next project controls
- Keyboard navigation (`←`, `→`, `Esc`)
- Mobile swipe navigation
- Responsive project layouts
- Visit Website links for supplied project URLs

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, then visit `/work`.

## Build

```bash
npm run build
npm run preview
```

## Project order

1. VEER ELEGANCE
2. KVATAM & CO
3. UP& AWAY
4. HSK BUILDERS
5. AAROH
6. ADVAIT CLINIC
7. BEPROMPTER AI

## Screenshot status

VEER ELEGANCE and Kvatam & Co are populated with screenshots supplied in the conversation. The other project pages intentionally show designed placeholders until their real website screenshots are supplied. Advait Clinic's website URL is also pending.

## Deployment / integration note

This is a standalone portfolio app. It can be deployed independently or mounted into an existing site later. Configure SPA fallback so direct visits to `/work/:slug` return `index.html`.
