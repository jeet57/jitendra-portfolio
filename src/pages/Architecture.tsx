import { useEffect } from "react";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import { setSEO } from "../utils/seo";

function getStudy(id: string) {
  const study = CASE_STUDIES.find((s) => s.id === id);
  if (!study) {
    throw new Error(`Case study "${id}" not found in CASE_STUDIES`);
  }
  return study;
}

export default function Architecture() {
  const formEngine = getStudy("arora-configurable-form-engine");
  const pantene = getStudy("pantene-latam");

  useEffect(() => {
    setSEO({
      title: "Architecture & Engineering Decisions | Jitendra Mishra",
      description:
        "Real architecture decisions and trade-offs from production React systems, drawn from Jitendra Mishra's case studies.",
      path: "/architecture",
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-4">Architecture &amp; Engineering Decisions</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-3xl">
        Rather than describe how this site's own folders are organized, this page walks
        through architecture decisions from two production systems referenced in the{" "}
        <a href="/case-studies" className="text-blue-600 underline">
          case studies
        </a>{" "}
        — where the interesting trade-offs actually were.
      </p>

      {/* Case study 1: Form engine migration */}
      <article className="mb-16">
        <h2 className="text-2xl font-semibold mb-1">{formEngine.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
          {formEngine.company} · {formEngine.duration}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold mb-2">The problem</h3>
            <p className="text-gray-600 dark:text-gray-400">{formEngine.problem}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">The architectural decision</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Rather than a page-by-page rewrite, the form engine was rebuilt around a{" "}
              <strong>configuration-driven architecture</strong>: form behavior (field
              visibility, defaults, validation rules, conditional UI logic) is expressed as
              data, not code. New enterprise forms are assembled by writing configuration,
              not by building new components — the reusable rendering layer stays fixed.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold mb-2">Why this trade-off</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl">
            A config-driven model adds upfront complexity in the rendering engine itself, in
            exchange for near-zero marginal cost per new form afterward. For a legacy Angular
            system where every new business workflow meant duplicated UI code, that trade paid
            off directly: state management was centralized in Redux Toolkit so form state,
            validation state, and submission state followed one predictable pattern regardless
            of how complex the configuration got, and code-splitting plus memoization kept the
            now-heavier rendering layer performant.
          </p>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold mb-2">Measured outcome</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            {formEngine.impact.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </article>

      {/* Case study 2: Pantene multi-region merge */}
      <article className="mb-16">
        <h2 className="text-2xl font-semibold mb-1">{pantene.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
          {pantene.company} · {pantene.duration}
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold mb-2">The problem</h3>
            <p className="text-gray-600 dark:text-gray-400">{pantene.problem}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">The architectural decision</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Five country sites were consolidated into a single Next.js platform using{" "}
              <strong>GeoIP-based routing</strong> at the edge to serve region-specific
              content from one codebase, backed by a headless CMS (Contentful) over GraphQL so
              regional marketing teams could publish without an engineering release.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold mb-2">Why this trade-off</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-3xl">
            Consolidating five independently-maintained sites into one meant every region now
            shares the same release train — a real cost if one region needs an urgent,
            isolated change. That cost was accepted because the prior state (five diverging
            codebases) was already the more expensive failure mode: every shared fix had to be
            re-implemented five times. Content, not code, became the primary unit of
            per-region variation.
          </p>
        </div>

        <div className="mt-8">
          <h3 className="font-semibold mb-2">Measured outcome</h3>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            {pantene.impact.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </article>

      {/* Cross-project principles */}
      <article>
        <h2 className="text-2xl font-semibold mb-4">Recurring engineering principles</h2>
        <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2 max-w-3xl">
          <li>
            Prefer moving variability into configuration or content over duplicating code
            paths, when the variability is expected to keep growing.
          </li>
          <li>
            Centralize state management early in systems with non-trivial form or workflow
            logic — it's cheaper to enforce one state pattern from the start than to
            retrofit it once multiple ad-hoc patterns exist.
          </li>
          <li>
            Treat performance work (code-splitting, memoization, lazy loading) as part of the
            architecture decision, not a later optimization pass — especially on data-heavy
            enterprise screens.
          </li>
        </ul>
      </article>
    </section>
  );
}
