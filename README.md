# Harendra Singh Yadav | Portfolio

Personal portfolio of a full-stack developer, with two project case studies, built with React and TypeScript.

**Live site:** https://portfolio-pi-bice-78.vercel.app/

## What's inside

- Hero with a canvas particle effect that forms my initials and reacts to the cursor
- Selected projects with live demos, source links and detailed case studies (architecture, key decisions, testing)
- Experience, stack, education and credentials
- Light theme with aqua and pink accents, plus a reduced-motion mode for accessibility

## Projects featured

- **Referral Hire**: a multi-tenant employee-referral SaaS (React, Node.js, Express, MongoDB, JWT)
- **AI-FitTrack**: an AI-powered fitness tracker using Strapi and the Google Gemini API

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Motion (animation), HTML canvas

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

```bash
npm run build     # production build in /dist
npm run preview   # preview the production build
```

## Project structure

```
src/
  components/   layout pieces and reusable UI
  sections/     home page sections (Hero, Work, Experience, About, Contact)
  pages/        full pages (Home, case studies, 404)
  data/         all content: projects, experience, case studies
  particles/    canvas particle engine
  hooks/ lib/   small helpers and shared animation settings
```

All content lives in `src/data`, so adding a project or editing text doesn't touch the layout code.

## Deployment

Deployed on Vercel. Every push to `main` triggers a new deployment.

## Contact

harendranik2003@gmail.com