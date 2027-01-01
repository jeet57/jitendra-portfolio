export type Role = {
  employer: string;
  client?: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  contributions: string[];
  technologies: string[];
};

export const EXPERIENCE: Role[] = [
  {
    employer: "Cognizant",
    client: "TD Bank",
    title: "Senior Associate — Frontend Lead",
    period: "Mar 2026 – Present",
    location: "Bangalore, India",
    summary:
      "Frontend lead for a banking assignment focused on federated Wire Payment and Account Transfer micro-frontends integrated into a unified host shell.",
    contributions: [
      "Architected and integrated Wire Payment and Account Transfer micro-frontends into a unified banking host shell",
      "Enabled independent squad deployments through Vite Module Federation, React.js, TypeScript and Zustand",
      "Directed and mentored a frontend squad, driving architectural standards, peer code reviews and AI-assisted workflows",
      "Accelerated sprint velocity by 25% through GitHub Copilot and Cursor-assisted delivery workflows",
      "Remediated 100% of critical and high-severity findings identified through Veracode and Snyk scans",
      "Streamlined Docker builds and CI/CD release workflows across staging and production banking environments",
    ],
    technologies: ["React.js", "TypeScript", "Vite", "Module Federation", "Zustand", "Docker", "CI/CD", "Veracode", "Snyk"],
  },
  {
    employer: "Cognizant",
    client: "JPMorgan Chase",
    title: "Senior Associate — Frontend Developer",
    period: "Jun 2023 – Feb 2026",
    location: "Bangalore, India",
    summary:
      "Frontend development for high-throughput financial SPAs and configurable banking workflows.",
    contributions: [
      "Engineered responsive financial SPAs using React.js, TypeScript and Redux Toolkit",
      "Accelerated initial rendering by 30% through route-based code splitting, lazy loading, render caching and bundle optimisation",
      "Designed REST and GraphQL data-fetching layers with TanStack Query, reducing redundant network requests by 40%",
      "Established modular UI component standards and drove automated test coverage above 80% with Jest and React Testing Library",
      "Lowered production regressions by 35% through stronger component standards and automated testing",
    ],
    technologies: ["React.js", "TypeScript", "Redux Toolkit", "TanStack Query", "REST", "GraphQL", "Jest", "React Testing Library"],
  },
  {
    employer: "DXC Technology",
    client: "United Airlines",
    title: "Senior Software Developer",
    period: "May 2022 – Jun 2023",
    location: "Bangalore, India",
    summary:
      "Frontend and API development for mission-critical cargo management and freight booking operations.",
    contributions: [
      "Built cargo management and freight booking modules using React.js and Express.js for 10,000+ daily freight records",
      "Led the incremental migration of legacy AngularJS and jQuery modules to React.js",
      "Reduced technical debt by 40% and improved maintainability through the migration programme",
      "Resolved more than 95% of QA, UAT and production defects within SLA",
    ],
    technologies: ["React.js", "JavaScript", "Express.js", "Redux", "REST APIs", "AngularJS", "jQuery"],
  },
  {
    employer: "Mindtree Ltd",
    client: "Procter & Gamble / Pantene — German Markets",
    title: "Senior Software Developer",
    period: "Jul 2019 – Apr 2022",
    location: "Bangalore, India",
    summary:
      "Modernisation of global consumer portals for Pantene across German regional markets, with international product and backend collaboration.",
    contributions: [
      "Re-architected regional storefronts on Next.js, Tailwind CSS, GraphQL and Contentful CMS",
      "Implemented SSR and ISR rendering strategies with headless CMS delivery",
      "Improved Core Web Vitals and organic SEO visibility by 25%",
      "Partnered with international product and backend teams across Europe to deliver multi-market releases on time",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "GraphQL", "Contentful", "SSR", "ISR"],
  },
  {
    employer: "Jireh Software Solutions & Regnant Technologies",
    title: "Software Developer",
    period: "Apr 2016 – Jun 2019",
    location: "Bangalore, India",
    summary:
      "Early-career full-stack and frontend delivery across client systems.",
    contributions: [
      "Delivered 23+ full-stack and cross-browser responsive web applications across client systems",
      "Built interfaces and integrations using JavaScript, PHP with CodeIgniter, MySQL, HTML5 and CSS3",
      "Worked across requirements, implementation, deployment, maintenance and client support",
    ],
    technologies: ["JavaScript", "PHP", "CodeIgniter", "MySQL", "HTML5", "CSS3", "WordPress"],
  },
];
