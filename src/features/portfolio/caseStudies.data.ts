export type DiagramKind = "microfrontend" | "form-engine" | "multi-region";

export type CaseStudy = {
  id: string;
  title: string;
  employer: string;
  client: string;
  role: string;
  duration: string;
  tech: string[];
  summary: string;
  problem: string;
  challenge: string;
  solution: string;
  contribution: string[];
  decisions: { decision: string; rationale: string }[];
  collaboration: string;
  performance?: string;
  testing: string;
  impact: { value: string; detail: string }[];
  lessonsLearned: string;
  diagram?: DiagramKind;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "td-bank-payment-micro-app",
    title: "Payment Micro-App — Federated Banking Flows",
    employer: "Cognizant",
    client: "TD Bank",
    role: "Senior Associate — Frontend Lead",
    duration: "Mar 2026 – Present",
    tech: ["React.js", "TypeScript", "Vite", "Module Federation", "Zustand", "Docker", "Veracode", "Snyk"],
    summary:
      "Federated Wire Payment and Account Transfer micro-frontends integrated into a unified banking host shell, with independent squad deployments and enterprise security controls.",
    problem:
      "Banking payment capabilities needed to be delivered by separate squads without turning the host application into a tightly coupled release bottleneck.",
    challenge:
      "The architecture had to isolate feature ownership while keeping navigation, shared dependencies, state boundaries, security checks and the host experience coherent in a Tier-1 banking environment.",
    solution:
      "Architected and integrated Wire Payment and Account Transfer micro-frontends into a unified banking host shell using Vite Module Federation, React.js, TypeScript and Zustand. Dockerised builds and CI/CD workflows support the release model, while Veracode and Snyk scans are part of the quality and security process.",
    contribution: [
      "Architected the host-shell integration for Wire Payment and Account Transfer micro-frontends",
      "Established boundaries for isolated feature ownership and independent squad deployment",
      "Directed and mentored the frontend squad through architecture standards and peer reviews",
      "Streamlined containerised build and release workflows across staging and production",
    ],
    decisions: [
      {
        decision: "Federated micro-frontends over a single tightly coupled banking frontend",
        rationale:
          "Independent squads needed to release payment capabilities without coordinating every host release. Federation supports that ownership model, while the host shell preserves a unified user journey.",
      },
      {
        decision: "Zustand for local micro-frontend state boundaries",
        rationale:
          "Feature state can remain close to the owning micro-frontend instead of creating a single cross-application store with unclear ownership.",
      },
      {
        decision: "Security scanning in the delivery path",
        rationale:
          "Veracode and Snyk findings are treated as release-quality concerns, not a late audit; critical and high-severity findings were remediated as part of the work.",
      },
    ],
    collaboration:
      "Directed and mentored a frontend squad, set peer-review standards and worked across product, backend, security and release teams in banking environments.",
    performance:
      "The federated delivery model reduces release coupling and Docker/CI/CD streamlining reduces deployment friction. The CV does not provide a browser performance metric for this assignment.",
    testing:
      "Quality strategy includes automated frontend testing, peer review, Veracode SAST and Snyk SCA scanning. The CV does not specify a test coverage percentage for this assignment.",
    impact: [
      {
        value: "100% independent squad deployments",
        detail: "Wire Payment and Account Transfer squads can deploy their micro-frontends independently",
      },
      {
        value: "25% faster sprint velocity",
        detail: "Reported improvement from standardised and AI-assisted delivery workflows",
      },
      {
        value: "100% critical/high findings remediated",
        detail: "Veracode and Snyk findings addressed for the reported severity levels",
      },
    ],
    lessonsLearned:
      "Micro-frontends only create leverage when ownership and delivery boundaries are explicit. The host shell, dependency policy and security pipeline matter as much as the federation configuration.",
    diagram: "microfrontend",
  },
  {
    id: "arora-configurable-form-engine",
    title: "Advance Arora — Configurable Banking Form Engine",
    employer: "Cognizant",
    client: "JPMorgan Chase",
    role: "Senior Associate — Frontend Developer",
    duration: "Jun 2023 – Feb 2026",
    tech: ["React.js", "TypeScript", "Redux Toolkit", "TanStack Query", "Jest", "React Testing Library", "Material UI"],
    summary:
      "A configurable, reusable UI system for mission-critical financial workflows, modernised around React and stronger frontend engineering standards.",
    problem:
      "The existing configurable form platform had become difficult to scale and maintain as business workflows increased in complexity, with duplicated UI logic and performance bottlenecks.",
    challenge:
      "The replacement had to support complex financial forms, preserve predictable state transitions and improve delivery speed without simply moving legacy complexity into a new framework.",
    solution:
      "Built a configuration-driven React form engine where field visibility, default values, validation and conditional UI behaviour are expressed as data. Redux Toolkit centralises form and submission state, while reusable Material UI components keep the rendering layer consistent.",
    contribution: [
      "Built configurable and reusable React components for dynamic financial workflows",
      "Established Redux Toolkit patterns for predictable form and validation state",
      "Designed REST and GraphQL data-fetching layers with TanStack Query",
      "Established modular UI component standards and supported the team through peer reviews",
    ],
    decisions: [
      {
        decision: "Configuration over duplicated page code",
        rationale:
          "New workflows can be assembled from configuration instead of introducing another bespoke screen, making the rendering system the durable investment.",
      },
      {
        decision: "Centralised state for complex form workflows",
        rationale:
          "Form, validation and submission state interact in ways that benefit from a predictable team-wide pattern rather than scattered local state.",
      },
      {
        decision: "Route-level loading and render optimisation",
        rationale:
          "Code splitting, lazy loading, render caching and bundle optimisation address the initial-load and repeated-render costs of a rich enterprise form platform.",
      },
    ],
    collaboration:
      "Worked with backend, QA and product teams on API integration, release readiness, UAT and production support for banking workflows.",
    performance:
      "Initial rendering speed improved by 30% through route-based code splitting, lazy loading, render caching and bundle optimisation.",
    testing:
      "Automated unit and integration coverage exceeded 80% using Jest and React Testing Library, lowering production regressions by 35%.",
    impact: [
      { value: "30% faster initial rendering", detail: "Reported improvement after rendering and bundle optimisation" },
      { value: "40% fewer redundant requests", detail: "Reported reduction through resilient TanStack Query data-fetching layers" },
      { value: "80%+ automated coverage", detail: "Jest and React Testing Library coverage across the UI system" },
      { value: "35% fewer regressions", detail: "Reported reduction after component standards and automated testing" },
    ],
    lessonsLearned:
      "For enterprise forms, the architecture should make the next workflow cheaper than the previous one. Configuration and predictable state are useful only when the rendering and validation contracts stay disciplined.",
    diagram: "form-engine",
  },
  {
    id: "united-cargo-frontend",
    title: "United Cargo — Freight Management System",
    employer: "DXC Technology",
    client: "United Airlines",
    role: "Senior Software Developer",
    duration: "May 2022 – Jun 2023",
    tech: ["React.js", "JavaScript", "Express.js", "Redux", "REST APIs"],
    summary:
      "High-volume cargo management and freight booking modules for operational teams working with more than 10,000 daily freight records.",
    problem:
      "Cargo operations needed reliable booking and management interfaces that could handle high-volume operational data without becoming difficult to change.",
    challenge:
      "The product included legacy AngularJS and jQuery modules alongside newer React work, so modernisation had to be incremental and release-safe.",
    solution:
      "Built React.js and Express.js modules for freight booking, optimised UI rendering for large data volumes and led the incremental migration of legacy AngularJS and jQuery modules to React.js.",
    contribution: [
      "Built mission-critical cargo management and freight booking modules",
      "Optimised UI rendering for 10,000+ daily freight records",
      "Spearheaded incremental migration from AngularJS and jQuery to React.js",
      "Resolved QA, UAT and production defects within SLA",
    ],
    decisions: [
      {
        decision: "Incremental migration over a big-bang rewrite",
        rationale:
          "Operational teams could not wait for a full platform replacement; screen-by-screen migration reduced delivery risk while steadily removing legacy cost.",
      },
      {
        decision: "Optimise the data-heavy paths first",
        rationale:
          "The most visible user cost was rendering and navigating large freight datasets, so performance work focused on those operational views.",
      },
    ],
    collaboration:
      "Worked with backend, QA and product teams through Agile sprints, UAT and production support while maintaining release stability.",
    performance:
      "Optimised UI rendering for more than 10,000 daily freight records. The CV does not provide a specific page-load metric for this assignment.",
    testing:
      "Resolved more than 95% of QA, UAT and production defects within SLA, with release validation across the migrated and newly built modules.",
    impact: [
      { value: "10,000+ daily records", detail: "Operational freight data supported by the UI" },
      { value: "40% less technical debt", detail: "Reported reduction after the incremental React migration" },
      { value: "95%+ defects within SLA", detail: "Reported QA, UAT and production resolution rate" },
    ],
    lessonsLearned:
      "Migration strategy is a product decision as much as a technical one: small, observable steps protect live operations and create room to improve the architecture continuously.",
  },
  {
    id: "pantene-modern-webs",
    title: "Pantene Modern Webs — German Markets",
    employer: "Mindtree Ltd",
    client: "Procter & Gamble / Pantene",
    role: "Senior Software Developer",
    duration: "Jul 2019 – Apr 2022",
    tech: ["Next.js", "React", "Tailwind CSS", "GraphQL", "Contentful", "SSR", "ISR"],
    summary:
      "Modernised regional Pantene storefronts for German markets using server-rendered Next.js and headless CMS delivery.",
    problem:
      "Legacy consumer portals limited performance, SEO visibility and the speed at which regional teams could publish content.",
    challenge:
      "The platform needed a reusable regional architecture that balanced SEO-critical rendering with content autonomy and coordinated delivery across international teams.",
    solution:
      "Re-architected storefronts on Next.js, Tailwind CSS, GraphQL and Contentful CMS. SSR and ISR rendering strategies supported SEO and performance while headless CMS delivery separated content publishing from application releases.",
    contribution: [
      "Re-architected regional storefronts with Next.js and reusable frontend patterns",
      "Implemented SSR and ISR rendering strategies",
      "Integrated Contentful CMS through GraphQL",
      "Partnered with international product and backend teams across Europe",
    ],
    decisions: [
      {
        decision: "SSR and ISR for different content lifecycles",
        rationale:
          "SEO-critical and frequently changing content benefit from different rendering and revalidation strategies; one rendering mode would not fit every page.",
      },
      {
        decision: "Headless CMS over engineering-owned content releases",
        rationale:
          "Regional teams needed to publish campaign content without waiting for a frontend deployment.",
      },
    ],
    collaboration:
      "Partnered directly with international product and backend teams across Europe to coordinate multi-market releases.",
    performance:
      "Improved Core Web Vitals and organic SEO visibility by 25% through the modernised rendering and content architecture.",
    testing:
      "Cross-browser, responsive and release verification across regional storefronts and content paths.",
    impact: [
      { value: "25% improved SEO visibility", detail: "Reported improvement after SSR/ISR and CMS modernisation" },
      { value: "Improved Core Web Vitals", detail: "Reported performance improvement for the regional storefronts" },
      { value: "Multi-market releases", detail: "Delivered in collaboration with European product and backend teams" },
    ],
    lessonsLearned:
      "A regional storefront is both a product surface and a publishing system. Rendering, content ownership and release coordination need to be designed together.",
    diagram: "multi-region",
  },
  {
    id: "metro-nom",
    title: "Metro NOM — Food Retail Platform",
    employer: "Mindtree Ltd",
    client: "Metro Cash & Carry",
    role: "Senior Software Engineer",
    duration: "Jan 2021 – Apr 2022",
    tech: ["React", "JavaScript", "REST APIs"],
    summary: "React frontend delivery for food retail and internal operational workflows.",
    problem: "Metro needed modern, maintainable interfaces for food retail and operational workflows.",
    challenge: "Features needed to ship across repeated releases without recreating the same UI patterns each time.",
    solution: "Built and enhanced React applications with reusable components and clean REST API integration.",
    contribution: ["Built reusable React components for operational workflows", "Integrated REST APIs for operational data", "Delivered stable UI features across multiple releases"],
    decisions: [{ decision: "Shared components over per-feature UI code", rationale: "Recurring lists, forms and status views were standardised to reduce duplication." }],
    collaboration: "Worked with Agile delivery teams across requirements, implementation and release verification.",
    testing: "Feature-level verification and release regression testing across sprints.",
    impact: [{ value: "Stable multi-release delivery", detail: "Features shipped reliably across successive sprints" }, { value: "Reduced duplication", detail: "Shared components supported recurring operational workflows" }],
    lessonsLearned: "Reusable component boundaries create value when they reflect repeated product behaviour rather than abstracting every visual similarity.",
  },
  {
    id: "miraqle",
    title: "Miraqle — Shareholder Information Platform",
    employer: "Mindtree Ltd",
    client: "Link Group",
    role: "Software Engineer",
    duration: "Jul 2019 – Jan 2020",
    tech: ["React", "JavaScript", "REST APIs"],
    summary: "Responsive React interfaces presenting shareholding and ownership information clearly for investors.",
    problem: "Investors needed a clearer way to access dense shareholding and ownership data.",
    challenge: "The interface needed to stay scannable, responsive and accessible while presenting data-heavy content.",
    solution: "Developed responsive React UI components with straightforward REST API integration and accessible data presentation.",
    contribution: ["Built responsive data-driven React interfaces", "Improved accessibility of investor-facing data"],
    decisions: [{ decision: "Accessible data presentation as a core requirement", rationale: "Semantic structure and keyboard-friendly navigation improve access to information for a broad investor audience." }],
    collaboration: "Worked with delivery and API teams to shape data-driven UI behaviour.",
    testing: "Component-level verification and cross-device responsiveness checks.",
    impact: [{ value: "Clearer investor access", detail: "Shareholding data presented in a scannable responsive interface" }],
    lessonsLearned: "Information architecture and accessibility matter as much as visual polish when the product is primarily data.",
  },
  {
    id: "additional-projects",
    title: "Early-Career Client & Product Projects",
    employer: "Jireh Software Solutions & Regnant Technologies",
    client: "Multiple client systems",
    role: "Software Developer",
    duration: "Apr 2016 – Jun 2019",
    tech: ["JavaScript", "PHP", "CodeIgniter", "MySQL", "HTML5", "CSS3", "WordPress"],
    summary: "End-to-end delivery of 23+ responsive web applications across client systems.",
    problem: "Clients needed web applications to support business operations across different domains.",
    challenge: "Requirements, frontend, integration, deployment and client support were often handled end to end.",
    solution: "Delivered responsive applications and integrations using JavaScript, PHP, CodeIgniter, MySQL, HTML5, CSS3 and WordPress.",
    contribution: ["Delivered 23+ full-stack and cross-browser responsive web applications", "Built interfaces and API integrations", "Handled deployment, maintenance and client support"],
    decisions: [],
    collaboration: "Worked directly with client stakeholders on requirements, fixes and delivery.",
    testing: "Manual verification against requirements and cross-browser/device testing.",
    impact: [{ value: "23+ applications", detail: "Responsive web applications delivered across client systems" }, { value: "End-to-end foundations", detail: "Experience across UI, APIs, databases, deployment and support" }],
    lessonsLearned: "Early end-to-end ownership created the foundation for later frontend specialisation and system-level thinking.",
  },
];
