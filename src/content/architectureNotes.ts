export type ArchitectureNote = {
  id: string;
  title: string;
  topic: string;
  basis: "production" | "experiment" | "learning";
  summary: string;
};

export const BASIS_LABELS: Record<ArchitectureNote["basis"], string> = {
  production: "Production experience",
  experiment: "Personal experiment",
  learning: "Learning project",
};

export const ARCHITECTURE_NOTES: ArchitectureNote[] = [
  {
    id: "federated-banking-flows",
    title: "Micro-frontends for independent banking delivery",
    topic: "Micro-frontends & Module Federation",
    basis: "production",
    summary:
      "How a unified banking host shell can integrate Wire Payment and Account Transfer micro-frontends while preserving squad ownership, independent deployments and explicit state boundaries.",
  },
  {
    id: "config-driven-ui",
    title: "Configuration-driven UI: when forms become data",
    topic: "Scalable frontend architecture",
    basis: "production",
    summary:
      "From the Advance Arora banking platform: moving field visibility, validation and conditional behaviour into configuration instead of duplicating screen code.",
  },
  {
    id: "enterprise-rendering-performance",
    title: "Keeping enterprise screens fast",
    topic: "React rendering & performance",
    basis: "production",
    summary:
      "Route-based code splitting, lazy loading, render caching and bundle optimisation applied to a financial SPA, with a reported 30% improvement in initial rendering.",
  },
  {
    id: "data-fetching-boundaries",
    title: "Reducing redundant requests in financial SPAs",
    topic: "Data layer architecture",
    basis: "production",
    summary:
      "How REST and GraphQL data-fetching layers with TanStack Query made caching and request ownership explicit, with a reported 40% reduction in redundant network requests.",
  },
  {
    id: "legacy-migration-strategy",
    title: "Incremental migration beats the big-bang rewrite",
    topic: "Modernisation strategy",
    basis: "production",
    summary:
      "Two migration contexts — AngularJS/jQuery to React and legacy banking forms to React — where small release-safe steps protected live operations.",
  },
  {
    id: "multi-region-frontend",
    title: "Regional storefronts: rendering and content as separate concerns",
    topic: "SSR, ISR & headless CMS",
    basis: "production",
    summary:
      "SSR, ISR, GraphQL and Contentful used together for Pantene regional storefronts, balancing SEO, Core Web Vitals and content publishing autonomy.",
  },
  {
    id: "secure-frontend-delivery",
    title: "Security scanning as a delivery responsibility",
    topic: "Frontend security",
    basis: "production",
    summary:
      "Working with Veracode SAST and Snyk SCA in a banking delivery workflow, treating critical and high-severity findings as release-quality concerns.",
  },
  {
    id: "design-systems",
    title: "Design systems for enterprise teams",
    topic: "Design systems",
    basis: "learning",
    summary:
      "Notes from studying how token-based systems scale across teams, grounded in experience building reusable component standards rather than claiming ownership of a full production design system.",
  },
  {
    id: "frontend-observability",
    title: "Frontend observability basics",
    topic: "Observability",
    basis: "learning",
    summary:
      "An area for continued depth: error tracking, Web Vitals monitoring and user-facing telemetry for frontend teams.",
  },
];
