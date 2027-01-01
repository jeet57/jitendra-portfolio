export type SkillLevel = "strong" | "working" | "learning";

export type Skill = {
  name: string;
  level: SkillLevel;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const LEVEL_LABELS: Record<SkillLevel, string> = {
  strong: "Strong experience — repeated production use",
  working: "Working knowledge — used in production or delivery workflows",
  learning: "Currently learning — building practical depth",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend core",
    skills: [
      { name: "React.js", level: "strong" },
      { name: "Next.js", level: "strong" },
      { name: "TypeScript", level: "strong" },
      { name: "JavaScript (ES6+)", level: "strong" },
      { name: "HTML5", level: "strong" },
      { name: "CSS3", level: "strong" },
      { name: "Tailwind CSS", level: "working" },
      { name: "Material UI", level: "working" },
    ],
  },
  {
    title: "React ecosystem & data",
    skills: [
      { name: "Redux Toolkit", level: "strong" },
      { name: "Zustand", level: "strong" },
      { name: "TanStack Query", level: "strong" },
      { name: "React Router", level: "working" },
      { name: "React Hook Form", level: "working" },
      { name: "Apollo Client", level: "working" },
      { name: "GraphQL", level: "working" },
      { name: "REST APIs", level: "strong" },
    ],
  },
  {
    title: "Frontend architecture & performance",
    skills: [
      { name: "Micro-frontends", level: "strong" },
      { name: "Vite Module Federation", level: "strong" },
      { name: "Frontend System Design", level: "strong" },
      { name: "Design Systems", level: "working" },
      { name: "SSR / SSG / ISR", level: "strong" },
      { name: "Core Web Vitals", level: "strong" },
      { name: "Code Splitting", level: "strong" },
      { name: "Bundle Optimisation", level: "working" },
    ],
  },
  {
    title: "Testing, security & delivery",
    skills: [
      { name: "Jest", level: "strong" },
      { name: "React Testing Library", level: "strong" },
      { name: "Unit & Integration Testing", level: "strong" },
      { name: "Veracode (SAST)", level: "working" },
      { name: "Snyk (SCA)", level: "working" },
      { name: "Docker", level: "working" },
      { name: "CI/CD Pipelines", level: "working" },
      { name: "GitHub Actions", level: "working" },
      { name: "Git", level: "strong" },
    ],
  },
  {
    title: "AI-assisted developer tools",
    skills: [
      { name: "GitHub Copilot", level: "working" },
      { name: "Cursor", level: "working" },
      { name: "Claude Code", level: "working" },
    ],
  },
];
