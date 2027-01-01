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
    id: "config-driven-ui",
    title: "Configuration-driven UI: when forms become data",
    topic: "Scalable frontend architecture",
    basis: "production",
    summary:
      "From a banking form engine migration: when the number of form variants keeps growing, moving variability from code into configuration beats duplicating components — and here is where that trade-off pays for itself.",
  },
  {
    id: "centralized-form-state",
    title: "One state pattern for complex form workflows",
    topic: "State management",
    basis: "production",
    summary:
      "Why Redux Toolkit was the right call for form, validation and submission state in enterprise workflows, and how enforcing a single pattern early was cheaper than retrofitting one later.",
  },
  {
    id: "enterprise-rendering-performance",
    title: "Keeping data-heavy enterprise screens fast",
    topic: "React rendering & performance",
    basis: "production",
    summary:
      "Code-splitting, lazy loading and memoisation applied to a real form engine and large shipment datasets — including a measured ~30% reduction in initial load time.",
  },
  {
    id: "multi-region-frontend",
    title: "Multi-region frontends: one codebase, content as variation",
    topic: "API integration patterns",
    basis: "production",
    summary:
      "From consolidating five Pantene country sites: GeoIP routing, a headless CMS as the variation mechanism, and why a shared release train was cheaper than five diverging codebases.",
  },
  {
    id: "legacy-migration-strategy",
    title: "Incremental migration beats the big-bang rewrite",
    topic: "Scalable frontend architecture",
    basis: "production",
    summary:
      "Two migrations (Angular to React, AngularJS to React) done screen by screen behind live operations — and the sequencing rules that kept both low-risk.",
  },
  {
    id: "accessible-data-ui",
    title: "Accessibility as a requirement in data-heavy UIs",
    topic: "Accessibility",
    basis: "production",
    summary:
      "Semantic markup, keyboard navigation and contrast applied to investor-facing and operational enterprise screens — and what changes when accessibility is scoped in from the start.",
  },
  {
    id: "design-systems",
    title: "Design systems for enterprise teams",
    topic: "Design systems",
    basis: "learning",
    summary:
      "Notes from studying how token-based design systems scale across teams — approached from experience building shared component libraries, but not yet applied to a full system in production.",
  },
  {
    id: "frontend-observability",
    title: "Frontend observability basics",
    topic: "Observability",
    basis: "learning",
    summary:
      "An area I am actively building depth in: error tracking, Web Vitals monitoring and user-facing telemetry for frontend teams.",
  },
  {
    id: "micro-frontends",
    title: "Micro-frontends: a sceptic's reading list",
    topic: "Micro-frontends",
    basis: "learning",
    summary:
      "My assessment from study, not production: the coordination costs of micro-frontends are real, and most enterprise problems I have seen are better solved with modular monolith frontend architecture.",
  },
];
