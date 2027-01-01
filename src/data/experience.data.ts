export type Role = {
  company: string;
  role: string;
  period: string;
  summary: string;
  contributions: string[];
  decisions?: string[];
};

export const EXPERIENCE: Role[] = [
  {
    company: "Cognizant",
    role: "Senior Associate (Senior Frontend Engineer – React)",
    period: "Jun 2023 – Present",
    summary:
      "Frontend engineering for a global banking client, rebuilding a legacy Angular form platform as a configuration-driven React system. Mentors two developers and leads frontend code reviews.",
    contributions: [
      "Rebuilt a legacy Angular enterprise form engine as a configuration-driven React application, now the primary platform for new business workflows",
      "Implemented centralised state management with Redux Toolkit across form, validation and submission flows",
      "Reduced initial load time by roughly 30% through code-splitting, lazy loading and memoisation of heavy rendering paths",
      "Reached over 80% unit and integration test coverage with Jest and React Testing Library",
      "Mentors two developers through code reviews, pairing sessions and task breakdown",
      "Supports UAT and production releases, diagnosing and resolving release-blocking frontend defects",
    ],
    decisions: [
      "Chose a configuration-driven architecture over a page-by-page rewrite, so new forms are expressed as data rather than new components",
      "Standardised reusable component patterns for the team to reduce duplicated UI code",
    ],
  },
  {
    company: "DXC Technology",
    role: "Senior Software Engineer (Frontend – React)",
    period: "May 2022 – Jun 2023",
    summary:
      "Frontend development on cargo booking and freight management modules for United Airlines' enterprise logistics systems.",
    contributions: [
      "Developed and enhanced React modules for cargo booking and freight management workflows used by drivers, shippers and airline operations",
      "Migrated legacy AngularJS and jQuery screens to a modern React architecture",
      "Optimised rendering for data-heavy screens working with large shipment datasets",
      "Resolved critical UAT and production issues in a fast-paced release environment",
      "Collaborated with backend, QA and product teams across Agile ceremonies and releases",
    ],
  },
  {
    company: "Mindtree",
    role: "Senior Software Engineer",
    period: "Jul 2019 – Apr 2022",
    summary:
      "Frontend modernisation for global retail and consumer clients, including Metro Cash & Carry and Pantene.",
    contributions: [
      "Migrated legacy applications to React-based architectures for global retail clients, reducing technical debt",
      "Built the Pantene LATAM platform consolidating five regional websites into a single Next.js application with GeoIP routing and a headless CMS",
      "Migrated the Pantene Germany website to Next.js with Contentful and GraphQL, improving SEO and Core Web Vitals",
      "Designed reusable UI components and shared frontend utilities adopted across projects",
      "Ensured cross-browser compatibility, responsiveness and consistent UI behaviour across devices",
    ],
  },
  {
    company: "Jireh Software Solutions",
    role: "Web Developer",
    period: "2018 – 2019",
    summary: "Client web application development across property, education and tourism domains.",
    contributions: [
      "Built web applications with JavaScript, PHP and MySQL for multiple client domains",
      "Developed responsive, cross-browser compatible interfaces and REST API integrations",
      "Handled deployment, maintenance and direct client support",
    ],
  },
  {
    company: "Regnant Technologies",
    role: "Software Developer",
    period: "2016 – 2018",
    summary: "Early-career development work on existing web products.",
    contributions: [
      "Enhanced existing web applications and delivered new UI features",
      "Collaborated on requirement analysis, bug fixes and production support",
      "Built frontend fundamentals through real-world delivery and deployment exposure",
    ],
  },
];
