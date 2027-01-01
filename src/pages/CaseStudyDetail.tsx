import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import { setSEO } from "../utils/seo";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {title}
      </h2>
      <div className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{children}</div>
    </section>
  );
}

export default function CaseStudyDetail() {
  const { id } = useParams();
  const study = CASE_STUDIES.find((s) => s.id === id);

  setSEO({
    title: study ? `${study.title} | Case Study` : "Case Study | Jitendra Mishra",
    description: study ? study.summary : "Engineering case study by Jitendra Mishra.",
    path: study ? `/case-studies/${study.id}` : "/case-studies",
  });

  if (!study) {
    return (
      <section className="container-page py-24 text-center">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Case study not found</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          This case study doesn&apos;t exist.{" "}
          <Link to="/case-studies" className="text-blue-600 underline dark:text-blue-400">
            Browse all case studies
          </Link>
        </p>
      </section>
    );
  }

  return (
    <article className="container-page animate-fade-up max-w-3xl pt-12 md:pt-16">
      <Link
        to="/case-studies"
        className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        ← All case studies
      </Link>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        {study.title}
      </h1>
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        {study.company} · {study.role} · {study.duration}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {study.tech.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      <Section title="Business problem">{study.problem}</Section>
      <Section title="Technical challenge">{study.challenge}</Section>
      <Section title="Architecture & solution">{study.solution}</Section>

      <Section title="My contribution">
        <ul className="space-y-1.5">
          {study.contribution.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {study.decisions.length > 0 && (
        <Section title="Engineering decisions">
          <div className="space-y-4">
            {study.decisions.map(({ decision, rationale }) => (
              <div key={decision} className="card">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{decision}</h3>
                <p className="mt-1 text-sm">{rationale}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {study.performance && <Section title="Performance & scalability">{study.performance}</Section>}
      <Section title="Testing & quality">{study.testing}</Section>

      <Section title="Outcome">
        <dl className="grid gap-3 sm:grid-cols-2">
          {study.impact.map(({ value, detail }) => (
            <div key={value} className="card">
              <dt className="font-semibold text-zinc-900 dark:text-zinc-100">{value}</dt>
              <dd className="mt-1 text-sm">{detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {study.links?.live && (
        <a
          href={study.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block text-blue-600 underline dark:text-blue-400"
        >
          View live →
        </a>
      )}
      {study.links?.repo && (
        <a
          href={study.links.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 ml-6 inline-block text-blue-600 underline dark:text-blue-400"
        >
          View repo →
        </a>
      )}
    </article>
  );
}
