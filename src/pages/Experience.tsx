import { useSEO } from "../hooks/useSEO"
import { EXPERIENCE } from "../data/experience.data";

export default function Experience() {
  useSEO({
    title: "Experience | Jitendra Mishra",
    description: "Professional experience of Jitendra Mishra across Cognizant, DXC Technology, Mindtree, banking, airline and consumer platforms.",
    path: "/experience",
  });

  return (
    <section className="container-page animate-fade-up max-w-5xl pt-12 md:pt-16">
      <p className="eyebrow">Experience</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">Professional Experience</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">A clear timeline of employers and client assignments. Client names identify project context, not direct employment.</p>

      <ol className="mt-10 space-y-12">
        {EXPERIENCE.map((role) => (
          <li key={`${role.employer}-${role.period}`} className="relative border-l border-zinc-200 pl-6 dark:border-zinc-800">
            <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 dark:border-zinc-950" />
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-8">
              <div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{role.title}</h2>
                <p className="mt-1 text-sm font-medium text-blue-600 dark:text-blue-400">{role.employer}{role.client ? ` · Client: ${role.client}` : ""}</p>
              </div>
              <p className="shrink-0 text-sm text-zinc-500 dark:text-zinc-400">{role.period} · {role.location}</p>
            </div>
            <p className="mt-4 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-400">{role.summary}</p>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Responsibilities & outcomes</h3>
            <ul className="mt-2 max-w-4xl space-y-2 leading-relaxed text-zinc-600 dark:text-zinc-400">
              {role.contributions.map((point) => <li key={point} className="flex gap-2"><span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />{point}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">{role.technologies.map((technology) => <span key={technology} className="tag">{technology}</span>)}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
