export type CaseStudy = {
  id: string;
  title: string;
  company: string;
  role: string;
  duration: string;
  tech: string[];
  summary: string;
  problem: string;
  challenge: string;
  solution: string;
  contribution: string[];
  decisions: { decision: string; rationale: string }[];
  performance?: string;
  testing: string;
  impact: { value: string; detail: string }[];
  links?: {
    live?: string;
    repo?: string;
  };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "arora-configurable-form-engine",
    title: "Configurable Form Engine for Enterprise Banking",
    company: "Cognizant (Client: JPMorgan Chase)",
    role: "Senior Associate / Senior React Developer",
    duration: "Jun 2023 – Present",
    tech: ["React", "JavaScript", "Redux Toolkit", "Jest", "React Testing Library", "Material UI"],
    summary:
      "Migration of a legacy Angular form platform to a configuration-driven React architecture that now powers new business workflows for a global bank.",
    problem:
      "The bank's existing form platform was built on legacy Angular. Every new business workflow meant writing new UI code, so form logic was duplicated across the system and became increasingly difficult to scale, maintain and optimise as complexity grew.",
    challenge:
      "The migration could not be a like-for-like rewrite: the platform had to keep serving existing workflows while new ones were being added, and the replacement had to make new forms cheaper to build — not just move the old cost from Angular to React.",
    solution:
      "I rebuilt the form engine around a configuration-driven architecture: field visibility, default values, validation rules and conditional UI behaviour are expressed as data, not code. A fixed reusable rendering layer interprets that configuration, so new enterprise forms are assembled by writing configuration rather than building new components. Redux Toolkit centralises form state, validation state and submission state behind one predictable pattern regardless of how complex a configuration gets.",
    contribution: [
      "Designed and built the configuration-driven form rendering architecture",
      "Implemented the centralised Redux Toolkit state pattern for form, validation and submission flows",
      "Built the reusable form component library with dynamic fields, defaults, validations and rule-based UI behaviour",
      "Led the code reviews and component standards for the team working on the platform",
    ],
    decisions: [
      {
        decision: "Configuration over code for form variability",
        rationale:
          "Every new workflow previously meant duplicated UI code. Moving variability into data made new forms near-zero marginal cost, at the price of more upfront complexity in the rendering engine — a trade that pays off as form count grows.",
      },
      {
        decision: "Redux Toolkit over lighter state options",
        rationale:
          "Form state, validation state and submission state interact in complex workflows; one predictable centralised pattern was cheaper to enforce across a team than component-local state with ad-hoc propagation.",
      },
      {
        decision: "Performance as part of the architecture, not a later pass",
        rationale:
          "The rendering layer is heavier than the page-per-component model it replaced, so code-splitting, lazy loading and memoisation were designed in from the start rather than retrofitted.",
      },
    ],
    performance:
      "Code-splitting and lazy loading keep the initial bundle small; memoisation of heavy field components keeps large forms responsive. Measured result: roughly 30% reduction in initial load time.",
    testing:
      "Over 80% unit and integration test coverage using Jest and React Testing Library, with coverage concentrated on the configuration interpreter and validation logic — the highest-risk areas of the engine.",
    impact: [
      {
        value: "~30% faster initial load",
        detail: "Measured reduction in initial load time after code-splitting and lazy loading",
      },
      {
        value: "80%+ test coverage",
        detail: "Unit and integration coverage with Jest and React Testing Library",
      },
      {
        value: "New forms via configuration",
        detail: "Business workflows now ship as configuration instead of new UI code, shortening time-to-market",
      },
      {
        value: "One state pattern",
        detail: "Centralised Redux Toolkit pattern replaced duplicated, ad-hoc form state handling",
      },
    ],
  },
  {
    id: "united-cargo-frontend",
    title: "Airline Cargo & Freight Management System",
    company: "DXC Technology (Client: United Airlines)",
    role: "Senior Software Engineer",
    duration: "May 2022 – Jun 2023",
    tech: ["React", "JavaScript", "Redux", "REST APIs", "Material UI"],
    summary:
      "Frontend modules for airline cargo booking and freight workflows used by drivers, shippers and airline operations teams.",
    problem:
      "Cargo and luggage operations needed a reliable, scalable UI to support shipment workflows across drivers, shippers and airline operations — with screens that had to stay responsive on large shipment datasets.",
    challenge:
      "The existing interfaces included legacy AngularJS and jQuery screens that were costly to maintain, and the data-heavy booking screens needed to remain responsive under realistic load.",
    solution:
      "I developed and enhanced React modules for cargo booking and freight management, integrated them with REST APIs, and migrated legacy AngularJS and jQuery screens to the React architecture incrementally so existing operations were never blocked.",
    contribution: [
      "Built and enhanced the React booking and freight management modules",
      "Integrated REST APIs for shipment data and workflows",
      "Migrated legacy AngularJS and jQuery screens to React incrementally",
      "Diagnosed and fixed critical UAT and production defects",
    ],
    decisions: [
      {
        decision: "Incremental migration over a big-bang rewrite",
        rationale:
          "Live operations could not pause for a platform swap; migrating screen by screen kept risk contained and let each migrated screen prove itself in production.",
      },
      {
        decision: "Virtualised and paginated rendering for large datasets",
        rationale:
          "Booking screens render large shipment lists; rendering everything up front was the main responsiveness risk, so data-heavy views were paginated and optimised rather than re-rendered wholesale.",
      },
    ],
    performance:
      "Optimised client-side rendering for data-heavy enterprise screens working with large shipment datasets.",
    testing:
      "Regression coverage through the team's existing test suites, with emphasis on booking workflow edge cases surfaced during UAT.",
    impact: [
      {
        value: "Stable release operations",
        detail: "Critical UAT and production issues resolved without blocking release trains",
      },
      {
        value: "Legacy screens retired",
        detail: "AngularJS and jQuery screens migrated to maintainable React architecture",
      },
      {
        value: "Responsive data-heavy UI",
        detail: "Large shipment datasets handled without degrading booking workflow performance",
      },
    ],
  },
  {
    id: "pantene-latam",
    title: "Pantene LATAM – Multi-Country Web Platform",
    company: "Mindtree (Client: Pantene)",
    role: "Senior Software Engineer",
    duration: "Aug 2020 – Dec 2021",
    tech: ["Next.js", "React", "Tailwind CSS", "GraphQL", "Contentful"],
    summary:
      "Consolidation of five independently maintained country websites into a single Next.js platform with GeoIP routing and a headless CMS.",
    problem:
      "Five country-specific Pantene sites were maintained as separate codebases. Every shared fix had to be re-implemented five times, and content updates depended on engineering effort in each region.",
    challenge:
      "Consolidation meant every region would share a release train — a real cost if one region needs an urgent isolated change. The architecture had to make per-region variation cheap without reintroducing five diverging codebases.",
    solution:
      "The five sites were merged into one Next.js platform using GeoIP-based routing at the edge to serve region-specific content from a single codebase. A headless CMS (Contentful) accessed over GraphQL lets regional marketing teams publish content without an engineering release, making content — not code — the unit of per-region variation.",
    contribution: [
      "Built the Next.js frontend architecture with GeoIP-based regional routing",
      "Integrated Contentful and GraphQL for region-specific content delivery",
      "Built shared component patterns used across all five regional sites",
      "Improved SEO structure and Core Web Vitals across regions",
    ],
    decisions: [
      {
        decision: "One codebase with GeoIP routing over five separate sites",
        rationale:
          "The prior state — five diverging codebases with five-times-reimplemented fixes — was already the more expensive failure mode than a shared release train.",
      },
      {
        decision: "Headless CMS as the variation mechanism",
        rationale:
          "Regional differences are mostly content, so moving variation into Contentful decoupled publishing from engineering releases entirely.",
      },
    ],
    performance:
      "Next.js server-side rendering and static generation improved Core Web Vitals relative to the legacy sites.",
    testing:
      "Verification across five regional contexts — routing, content resolution and SEO behaviour tested per region.",
    impact: [
      {
        value: "5 sites → 1 platform",
        detail: "Shared fixes now implemented once instead of five times",
      },
      {
        value: "Marketing self-service",
        detail: "Regional teams publish content without engineering releases",
      },
      {
        value: "Improved SEO",
        detail: "Unified SEO structure and improved Core Web Vitals across regions",
      },
    ],
  },
  {
    id: "pantene-de",
    title: "Pantene Germany – Modern Web Migration",
    company: "Mindtree (Client: Pantene Germany)",
    role: "Senior Software Engineer",
    duration: "Feb 2020 – Jul 2020",
    tech: ["Next.js", "React", "Tailwind CSS", "GraphQL", "Contentful"],
    summary:
      "Migration of the Pantene Germany website to a modern Next.js architecture with a headless CMS — the pilot for the later LATAM consolidation.",
    problem:
      "The legacy brand website limited performance, SEO and content management efficiency; content updates required engineering involvement.",
    challenge:
      "The migration had to preserve existing SEO rankings while moving to a new rendering architecture and a new content workflow for the marketing team.",
    solution:
      "Migrated the site to Next.js with Contentful and GraphQL: server-side rendering for SEO-critical pages, and a CMS-driven content model that let the regional team update content directly.",
    contribution: [
      "Built the Next.js page architecture and component library",
      "Integrated Contentful and GraphQL content delivery",
      "Preserved and improved SEO structure during the migration",
    ],
    decisions: [
      {
        decision: "Server-side rendering for SEO-critical pages",
        rationale:
          "Brand pages live and die by search ranking, so rendering strategy was chosen for SEO first, with static generation where content allowed.",
      },
    ],
    performance:
      "Improved Core Web Vitals against the legacy site through Next.js rendering and optimised asset delivery.",
    testing:
      "Cross-browser and responsive verification, with SEO audits comparing the migrated site against the legacy baseline.",
    impact: [
      {
        value: "Improved Core Web Vitals",
        detail: "Measured against the legacy site's baseline",
      },
      {
        value: "Faster content updates",
        detail: "Regional team publishes directly through Contentful",
      },
      {
        value: "Blueprint for LATAM",
        detail: "Architecture and patterns reused for the five-site consolidation",
      },
    ],
  },
  {
    id: "metro-nom",
    title: "Metro NOM – Food Retail Platform",
    company: "Mindtree (Client: Metro Cash & Carry)",
    role: "Senior Software Engineer",
    duration: "Jan 2021 – Apr 2022",
    tech: ["React", "JavaScript", "REST APIs"],
    summary:
      "React frontend for food retail and internal operational workflows at Metro Cash & Carry.",
    problem:
      "Metro needed a modern React-based frontend to support food retail and internal operational workflows, replacing ageing interfaces.",
    challenge:
      "The platform needed stable, repeated feature delivery across releases while remaining maintainable for the teams following on from it.",
    solution:
      "Built and enhanced React applications focused on reusable components and clean REST API integration, delivering stable features across multiple releases.",
    contribution: [
      "Built reusable React components for retail operational workflows",
      "Integrated REST APIs for operational data",
      "Delivered stable features across successive releases",
    ],
    decisions: [
      {
        decision: "Shared component library over per-feature UI code",
        rationale:
          "Recurring operational workflows (lists, forms, status views) were standardised into shared components to reduce duplication across releases.",
      },
    ],
    testing: "Feature-level verification and release regression testing across sprints.",
    impact: [
      {
        value: "Stable multi-release delivery",
        detail: "Features shipped reliably across successive sprints",
      },
      {
        value: "Reduced duplication",
        detail: "Shared components replaced per-feature UI code for recurring workflows",
      },
    ],
  },
  {
    id: "miraqle",
    title: "Miraqle – Shareholder Information Platform",
    company: "Mindtree (Client: Link Group)",
    role: "Software Engineer",
    duration: "Jul 2019 – Jan 2020",
    tech: ["React", "JavaScript", "REST APIs"],
    summary:
      "React interfaces presenting shareholding and ownership data clearly for investors.",
    problem:
      "Investors needed a user-friendly interface to access shareholding and ownership information that was previously difficult to navigate.",
    challenge: "Presenting dense financial data in a way that is accessible, responsive and quick to scan.",
    solution:
      "Developed React-based UI components that present shareholder data clearly, with responsive layouts and straightforward REST API integration.",
    contribution: [
      "Built responsive, data-driven React interfaces for shareholder information",
      "Improved accessibility of investor-facing data",
    ],
    decisions: [
      {
        decision: "Accessible data presentation as a feature",
        rationale:
          "Investor information has a broad audience, so semantic markup and keyboard-friendly navigation were treated as requirements, not enhancements.",
      },
    ],
    testing: "Component-level verification and cross-device responsiveness checks.",
    impact: [
      {
        value: "Clearer investor access",
        detail: "Shareholding data presented in a scannable, responsive interface",
      },
    ],
  },
  {
    id: "additional-projects",
    title: "Early-Career Client & Product Projects",
    company: "Jireh Software Solutions & Regnant Technologies",
    role: "Web / Software Developer",
    duration: "2016 – 2019",
    tech: ["JavaScript", "PHP", "CodeIgniter", "MySQL", "WordPress"],
    summary:
      "Foundation years: end-to-end delivery of web applications across property management, education, tourism and internal reporting domains.",
    problem:
      "Multiple clients needed web-based solutions to support business operations such as property management, education platforms, tourism bookings and internal reporting.",
    challenge:
      "Working without the specialisation of a large team: requirements, frontend, integration, deployment and client support were handled end to end.",
    solution:
      "Designed and developed dynamic web applications using PHP, MySQL and JavaScript — responsive UIs, backend API integration and customised WordPress solutions per client requirements.",
    contribution: [
      "Delivered multiple production-ready client applications across domains",
      "Implemented responsive, cross-browser compatible UIs",
      "Handled deployment, maintenance and direct client support",
    ],
    decisions: [],
    testing: "Manual verification against client requirements; cross-browser and device testing.",
    impact: [
      {
        value: "End-to-end delivery",
        detail: "Production applications shipped across multiple client domains",
      },
      {
        value: "Full-stack foundations",
        detail: "Early experience across UI, APIs, databases and deployment",
      },
    ],
  },
];
