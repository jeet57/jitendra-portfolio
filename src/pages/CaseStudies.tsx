import { useSEO } from "../hooks/useSEO"
import CaseStudyCard from "../features/portfolio/CaseStudyCard";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";

export default function CaseStudies() {
  useSEO({
    title: "Engineering Case Studies | Jitendra Mishra",
    description: "Enterprise frontend case studies by Jitendra Mishra across TD Bank, JPMorgan Chase, United Airlines and Procter & Gamble.",
    path: "/case-studies",
  });

  return (
    <section className="container-page animate-fade-up pt-12 md:pt-16">
      <p className="eyebrow">Selected work</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">Engineering case studies</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">Real enterprise systems explained through business context, architecture, individual contribution, decisions, quality strategy and outcomes. Client-specific details are intentionally sanitised.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">{CASE_STUDIES.map((study) => <CaseStudyCard key={study.id} study={study} />)}</div>
    </section>
  );
}
