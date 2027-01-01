import { setSEO } from "../utils/seo";
import { EXPERIENCE } from "../data/experience.data";

export default function Experience() {
  setSEO({
    title: "Experience | Jitendra Mishra",
    description:
      "Professional experience of Jitendra Mishra, Senior Frontend Engineer — React, Redux and enterprise UI systems for banking, logistics and consumer brands.",
    path: "/experience",
  });

  return (
    <section className="container-page animate-fade-up max-w-4xl pt-12 md:pt-16">
      <p className="eyebrow">Experience</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Professional Experience
      </h1>

      <ol className="mt-10 space-y-12">
        {EXPERIENCE.map((role) => (
          <li key={`${role.company}-${role.period}`} className="relative border-l border-zinc-200 pl-6 dark:border-zinc-800">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-blue-600 dark:border-zinc-950"
            />
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {role.role}
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {role.company} · {role.period}
            </p>
            <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{role.summary}</p>

            <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Contributions
            </h3>
            <ul className="mt-2 space-y-1.5 leading-relaxed text-zinc-600 dark:text-zinc-400">
              {role.contributions.map((point) => (
                <li key={point} className="flex gap-2">
                  <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  {point}
                </li>
              ))}
            </ul>

            {role.decisions && role.decisions.length > 0 && (
              <>
                <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Engineering decisions
                </h3>
                <ul className="mt-2 space-y-1.5 leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {role.decisions.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                      {point}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
