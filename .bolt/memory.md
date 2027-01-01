# Project memory

## Product intent & audience

- Vite + React single-page portfolio for a senior frontend engineer (React.js / JavaScript, 10.5+ years, enterprise UI architecture).
- Target audience: recruiters, hiring managers, engineering peers; goal is honest, verifiable self-presentation (skills labeled Expert / Proficient / Familiar; no inflated claims).
- Content structure: hero, About, Technical Expertise, Leadership & Collaboration (mentions mentoring 2 developers, no management claim), expanded Experience, 7 in-depth case studies (problem, challenge, architecture, contribution, trade-offs, performance, testing, outcomes), 9 Architecture notes each tagged Production experience / Personal experiment / Learning project.
- SEO: metadata, person JSON-LD, sitemap with 15 URLs.

## Brand personality & voice

- Honest, understated, credible; avoids overstatement (e.g., TypeScript "familiar", no fabricated backend/Node claims).
- Aesthetic reference: Linear/Vercel — minimal, restrained, professional.

## Visual design & UX direction

- Inter font; zinc/blue restrained palette; dark mode supported.
- Subtle fade-up animations; no percentage skill bars (color-coded levels instead); no emoji icons.
- Mobile hamburger navigation; single-page layout reading from a central data file.

## Decisions, constraints & rationale

- Skills.tsx reported missing in a stale terminal error; verified to exist — build, lint, and 6 tests all pass.
- Case study metrics (~30% load-time improvement, 80%+ test coverage) carried over from the user's original site, pending user verification.
- Real CV is now wired up: resume download buttons (hero, About, Contact, footer) point to the user's actual PDF (kept under a private filename), served as "Jitendra-Mishra-Resume.pdf"; placeholder removed. Production build verified.

## Open questions & assumptions

- User to confirm or correct the carried-over metrics (~30%, 80%+).
- Optional inputs awaited: professional headshot; links to public articles/repos for Architecture notes.
- Portfolio is otherwise complete and ready to share.