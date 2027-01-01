import { setSEO } from "../utils/seo";
import CaseStudyCard from "../features/portfolio/CaseStudyCard";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";

export default function CaseStudies() {
  setSEO({
    title: "Engineering Case Studies | Jitendra Mishra",
    description:
      "Enterprise React case studies by Jitendra Mishra — form engine architecture, airline cargo systems and multi-country platforms, with real trade-offs and outcomes.",
    path: "/case-studies",
  });

  return (
    <section className="container-page animate-fade-up pt-12 md:pt-16">
      <p className="eyebrow">Projects</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Featured Engineering Case Studies
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">
        Real production systems — the business problem, the architecture, the decisions and
        trade-offs, and the measurable outcome where verified.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {CASE_STUDIES.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>
    </section>
  );
}
