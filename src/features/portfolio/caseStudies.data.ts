export type CaseStudy = {
  id: string;
  title: string;
  company: string;
  role: string;
  duration: string;
  tech: string[];
  problem?: string;
  solution?: string;
  impact: string[];
  links?: {
    live?: string;
    repo?: string;
  };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "arora-configurable-form-engine",
    title: "Arora Advance – Configurable Form Engine",
    company: "Cognizant (Client: JPMorgan Chase)",
    role: "Senior Associate / Senior React Developer",
    duration: "Jun 2023 – Present",
    tech: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Material UI",
      "JavaScript",
      "GitHub"
    ],
    problem:
      "The existing configurable form engine was built using legacy Angular, which had become difficult to scale, maintain, and optimize as business workflows increased in complexity.",
    solution:
     "Did the migration of the form engine from Angular to React using a configuration-based architecture. Designed reusable form components with support for dynamic field visibility, default values, validations, and rule-based UI behavior. Implemented centralized state management using Redux Toolkit and optimized performance through code-splitting, lazy loading, and memoization.",
   impact: [
       "Enabled rapid configuration of complex enterprise forms without duplicating UI code",
      "Allowed teams to shift form logic from code to configuration, reducing time-to-market",
      "Migrated a complex enterprise form engine from Angular to React",
      "Enabled faster onboarding of new business workflows through configuration",
      "Reduced initial load time by ~30%",
      "Improved maintainability with standardized reusable components",
      "Achieved 80%+ unit and integration test coverage"
    ],
  },

  {
    id: "united-cargo-frontend",
    title: "United Cargo – Freight & Luggage Management System",
    company: "DXC Technology (Client: United Airlines)",
    role: "Senior Software Engineer",
    duration: "May 2022 – Jun 2023",
    tech: [
      "React",
      "JavaScript",
      "Redux",
      "REST APIs",
      "Material UI"
    ],
    problem:
      "Cargo and luggage operations required a reliable, scalable UI to support shipment workflows across drivers, shippers, and airline operations.",
    solution:
      "Developed and enhanced React-based UI modules for cargo and luggage workflows. Integrated REST APIs and optimized performance for data-heavy enterprise screens.",
    impact: [
      "Improved usability of cargo booking and management workflows",
      "Optimized UI performance for large datasets",
      "Resolved critical UAT and production issues",
      "Contributed to stability of enterprise logistics platform"
    ],
  },

  {
    id: "metro-nom",
    title: "Metro NOM – Food Retail Platform",
    company: "Mindtree (Client: Metro Cash & Carry)",
    role: "Senior Software Engineer",
    duration: "Jan 2021 – Apr 2022",
    tech: ["React", "JavaScript", "REST APIs"],
    problem:
      "Metro required a modern React-based frontend to support food retail and internal operational workflows.",
    solution:
      "Built and enhanced React applications with focus on usability, reusable components, and seamless API integration.",
    impact: [
      "Improved frontend maintainability",
      "Delivered stable UI features across multiple releases",
      "Supported retail operational workflows effectively"
    ],
  },

  {
    id: "pantene-latam",
    title: "Pantene LATAM – Multi-Country Modern Web Platform",
    company: "Mindtree (Client: Pantene)",
    role: "Senior Software Engineer",
    duration: "Aug 2020 – Dec 2021",
    tech: ["Next.js", "Tailwind CSS", "GraphQL", "Contentful"],
    problem:
      "Multiple country-specific Pantene websites were difficult to maintain and scale independently.",
    solution:
      "Merged five regional websites into a single platform using GeoIP-based routing and a modern Next.js architecture integrated with a headless CMS.",
    impact: [
      "Unified multiple regional sites into one scalable platform",
      "Improved SEO and reduced content publishing effort"
    ],
  },

  {
    id: "pantene-de",
    title: "Pantene Germany – Modern Web Migration",
    company: "Mindtree (Client: Pantene Germany)",
    role: "Senior Software Engineer",
    duration: "Feb 2020 – Jul 2020",
    tech: ["Next.js", "Tailwind CSS", "GraphQL", "Contentful"],
    problem:
      "Legacy brand websites limited performance, SEO optimization, and content management efficiency.",
    solution:
      "Migrated Pantene Germany website to a modern Next.js architecture with Contentful CMS and GraphQL integration.",
    impact: [
      "Improved SEO and Core Web Vitals",
      "Enabled faster content updates for regional teams"
    ],
  },

  {
    id: "miraqle",
    title: "Miraqle – Shareholder Information Platform",
    company: "Mindtree (Client: Link Group)",
    role: "Software Engineer",
    duration: "Jul 2019 – Jan 2020",
    tech: ["React", "JavaScript", "REST APIs"],
    problem:
      "Investors required a user-friendly interface to access shareholding and ownership information.",
    solution:
      "Developed React-based UI components to present shareholder data clearly and efficiently.",
    impact: [
      "Delivered responsive and data-driven interfaces",
      "Improved accessibility of investor information"
    ],
  },
{
  id: "additional-projects",
  title: "Additional Client & Product Projects",
  company: "Jireh Software Solutions & Regnant Technologies",
  role: "Web / Software Developer",
  duration: "2016 – 2019",
  tech: [
    "React",
    "PHP",
    "CodeIgniter",
    "MySQL",
    "JavaScript",
    "WordPress"
  ],
  problem:
    "Multiple clients required web-based solutions to support business operations such as property management, education platforms, tourism bookings, and internal reporting systems.",
  solution:
    "Designed and developed dynamic web applications using PHP, MySQL, and JavaScript. Built responsive user interfaces, integrated backend APIs, and customized WordPress solutions based on client requirements.",
  impact: [
    "Delivered multiple production-ready client applications across different domains",
    "Implemented responsive and cross-browser compatible UIs",
    "Built strong foundations in frontend-backend integration",
    "Gained real-world experience in deployment, maintenance, and client support"
  ],
}
];
