# Jitendra Mishra — Portfolio

Personal portfolio for Jitendra Mishra, Senior / Lead Frontend Engineer focused on React.js, Next.js, TypeScript, micro-frontends and frontend system design.

**Production site:** https://jitendramishra.vercel.app

## Project overview

A React and TypeScript portfolio designed for international product engineering roles. It presents verified experience across Cognizant assignments with TD Bank and JPMorgan Chase, DXC Technology with United Airlines, and Mindtree with Procter & Gamble / Pantene, alongside architecture notes and sanitised case studies.

## Technology stack

- React 19 and TypeScript
- Vite 7 and React Router 7
- Redux Toolkit for theme state
- Tailwind CSS for the design system
- Vitest and Testing Library for automated tests
- GitHub Actions and Vercel deployment

## Getting started

```bash
npm install
npm run dev
```

The development server runs the Vite application locally.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Run the strict TypeScript project check |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Run the Vitest test suite once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run build` | Generate the sitemap, type-check and build production assets |
| `npm run preview` | Preview the production build |
| `npm run generate:sitemap` | Regenerate `public/sitemap.xml` from routes and case studies |

## Project structure

```text
src/
  app/          Application bootstrap and routing
  components/   Shared UI, diagrams and navigation
  content/      Site metadata, skills, leadership and architecture notes
  data/         Structured professional experience
  features/     Portfolio case studies and theme state
  hooks/        Theme and scroll behaviour
  layouts/      Shared page shell
  pages/        Route-level views
  store/        Redux store configuration
  styles/       Tailwind entry point and design tokens
  utils/        SEO helper
public/
  Jitendra_Mishra_Europe_Frontend_Lead_CV.pdf  Resume asset
  og.svg        Social sharing image
  robots.txt    Crawler rules and sitemap location
  sitemap.xml   Generated public route map
```

## Updating content

- Update contact details, domain and resume path in `src/content/site.ts`.
- Update the professional timeline in `src/data/experience.data.ts`. Keep employer and client assignments separate.
- Add or edit case studies in `src/features/portfolio/caseStudies.data.ts`. Include only verified facts and sanitise confidential implementation details.
- Update skill categories in `src/content/skills.ts` using `strong`, `working` or `learning` rather than percentage scores.
- Run `npm run generate:sitemap` after adding routes or case studies.

## SEO

The canonical production domain is centralised in `src/content/site.ts`. Route-level metadata is applied through `src/utils/seo.ts`; the build regenerates the sitemap from `src/routes/paths.ts` and the case-study data. The root document includes Person and WebSite structured data plus Open Graph and Twitter metadata.

## Deployment

Vercel serves the Vite build with the SPA rewrite in `vercel.json`, allowing client-side routes to resolve to `index.html`. The GitHub Actions workflow runs install, lint, tests and production build checks for pushes and pull requests to `main`.

## Contact

- Email: jeet.mishra57@gmail.com
- LinkedIn: https://www.linkedin.com/in/jitendra-mishra-1117025a
- GitHub: https://github.com/jeet57
