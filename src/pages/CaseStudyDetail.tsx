import { Link, useParams } from "react-router-dom";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import { useSEO } from "../hooks/useSEO"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{title}</h2>
      <div className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{children}</div>
    </section>
  );
}

export default function CaseStudyDetail() {
  const { id } = useParams();
  const study = CASE_STUDIES.find((candidate) => candidate.id === id);

  useSEO({
    title: study ? `${study.title} | Jitendra Mishra` : "Case Study | Jitendra Mishra",
    description: study ? study.summary : "Frontend engineering case study by Jitendra Mishra.",
    path: study ? `/case-studies/${study.id}` : "/case-studies",
  });

  if (!study) {
    return (
      <section className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Case study not found</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">This case study doesn&apos;t exist. <Link to="/case-studies" className="text-blue-600 underline dark:text-blue-400">Browse all case studies</Link></p>
      </section>
    );
  }

  return (
    <article className="container-page animate-fade-up max-w-4xl pt-12 md:pt-16">
      <Link to="/case-studies" className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">← All case studies</Link>
      <p className="eyebrow mt-7">{study.client}</p>
      <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">{study.title}</h1>
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">{study.employer} · {study.role} · {study.duration}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">{study.tech.map((technology) => <span key={technology} className="tag">{technology}</span>)}</div>

      {study.diagram && <ArchitectureDiagram kind={study.diagram} />}
      <Section title="Project overview"><p className="text-lg text-zinc-700 dark:text-zinc-300">{study.summary}</p></Section>
      <Section title="Business context & problem">{study.problem}</Section>
      <Section title="Technical challenge">{study.challenge}</Section>
      <Section title="Architecture & solution">{study.solution}</Section>
      <Section title="My role & contribution"><ul className="space-y-2">{study.contribution.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />{item}</li>)}</ul></Section>
      <Section title="Key engineering decisions"><div className="space-y-4">{study.decisions.map(({ decision, rationale }) => <div key={decision} className="card"><h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{decision}</h3><p className="mt-1 text-sm">{rationale}</p></div>)}</div></Section>
      <Section title="Team collaboration">{study.collaboration}</Section>
      {study.performance && <Section title="Performance & scalability">{study.performance}</Section>}
      <Section title="Testing, security & quality">{study.testing}</Section>
      <Section title="Results & impact"><dl className="grid gap-3 sm:grid-cols-2">{study.impact.map(({ value, detail }) => <div key={value} className="card"><dt className="font-semibold text-zinc-900 dark:text-zinc-100">{value}</dt><dd className="mt-1 text-sm">{detail}</dd></div>)}</dl></Section>
      <Section title="Trade-offs & lessons learned">{study.lessonsLearned}</Section>
    </article>
  );
}
