export type CaseStudy = {
  id: string;
  title: string;
  company: string;
  role: string;
  duration: string;
  tech: string[];
  problem: string;
  solution: string;
  impact: string[];
  links?: {
    live?: string;
    repo?: string;
  };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "enterprise-dashboard",
    title: "Enterprise Dashboard Platform",
    company: "Cognizant",
    role: "Senior Frontend Engineer",
    duration: "2023 – Present",
    tech: ["React", "TypeScript", "Redux Toolkit", "React Query"],
    problem:
      "Legacy SPA had slow load times, tightly coupled components, and poor scalability.",
    solution:
      "Redesigned the frontend using a feature-based React architecture, standardized Redux Toolkit for predictable state management, and optimized bundle size using dynamic imports and code-splitting.",
    impact: [
      "Reduced initial page load time by ~30%",
      "Reusable component library adopted across teams",
      "Improved test coverage to 80%+",
    ],
  },
  {
    id: "pantene-modern-web",
    title: "Pantene Modern Web",
    company: "Pantene (Germany)",
    role: "Senior Software Engineer",
    duration: "2021 – 2022",
    tech: ["Next.js", "GraphQL", "Tailwind CSS", "Contentful"],
    problem:
      "Multiple brand sites were hard to maintain and lacked SEO optimization.",
    solution:
      "Migrated legacy websites to a modern Next.js stack with headless CMS integration.",
    impact: [
      "Improved SEO and Core Web Vitals",
      "Faster content updates via CMS",
      "Unified design system across regions",
    ],
  },
];


