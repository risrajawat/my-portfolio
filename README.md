# Rishabh Singh | Portfolio

Personal portfolio of a Full Stack & GenAI Developer.

**Live:** https://rishabh17.vercel.app

## Featured projects

| Project | What it is | Links |
|---|---|---|
| MockMate | AI-powered voice interview platform | [GitHub](https://github.com/risrajawat/MockMate) · [Live](https://mock-mate-blue.vercel.app/) |
| CodeGuard | AI code review extension for VS Code | [GitHub](https://github.com/risrajawat/CodeGaurd) · [Marketplace](https://marketplace.visualstudio.com/items?itemName=rsdevtools.codeguard-ai-scanning) |
| QueryPilot | Conversational Text-to-SQL assistant | [GitHub](https://github.com/risrajawat/queryPilot) · [Live](https://query-pilot-rust.vercel.app/) |

## Features

- Case study page for each project
- Slide and scroll animations with reduced-motion support
- Responsive layout with a mobile menu
- Resume download
- Contact form powered by Web3Forms
- SEO metadata, sitemap, social sharing image and custom 404 page

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, Motion, Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | Purpose |
|---|---|
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |

## Editing content

| What | Where |
|---|---|
| Projects and social links | `lib/data.ts` |
| About, skills, achievements, education | `app/page.tsx` |
| Hero section and photo | `components/Hero.tsx` |
| Project screenshots | `public/projects/` |
| Resume | `public/resume.pdf` |
| Contact form access key | `components/ContactForm.tsx` |

## Deployment

Deployed on Vercel with the **Next.js** framework preset. Pushing to `main` triggers a new deployment.