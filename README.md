# Jitendra Mishra — Portfolio

Personal portfolio site for Jitendra Mishra, Senior Frontend Engineer (React / TypeScript).

**Live site:** https://jitendra-portfolio-ten.vercel.app

## What this is

A single-page portfolio built to showcase enterprise frontend engineering work — case studies from Cognizant (JPMorgan Chase), DXC Technology (United Airlines), and Mindtree (Pantene, Metro, Link Group), along with full professional experience and architecture notes.

## Tech stack

- **React 19** + **TypeScript**
- **Vite 7** for build tooling
- **React Router 7** for client-side routing
- **Redux Toolkit** for global UI state (theme)
- **Tailwind CSS** for styling

## Project structure

```
src/
  app/          App bootstrap, providers, and routing
  components/   Shared, reusable UI (Navbar, Footer, buttons, error boundary)
  content/      Site-wide static content (nav items, contact/site metadata)
  data/         Structured content data (experience history)
  features/     Domain-specific logic and data (portfolio case studies, theme)
  hooks/        Custom React hooks
  layouts/      Shared page layout
  pages/        Route-level page components
  store/        Redux store configuration
  styles/       Global Tailwind entry point
  utils/        Small utilities (SEO helper)
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # type-check and build for production
npm run preview    # preview the production build locally
npm run lint       # run ESLint
```

## Deployment

Deployed on Vercel with SPA rewrites configured in `vercel.json` (all routes fall back to `index.html` for client-side routing).

## Contact

- Email: jeet.mishra57@gmail.com
- LinkedIn: [linkedin.com/in/jitendra-mishra-1117025a](https://www.linkedin.com/in/jitendra-mishra-1117025a)
- GitHub: [github.com/jeet57](https://github.com/jeet57)
