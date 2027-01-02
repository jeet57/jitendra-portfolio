import { useSEO } from "../hooks/useSEO";
import { SKILL_CATEGORIES } from "../content/skills";
import type { SkillLevel } from "../content/skills";

const LEVEL_STYLES: Record<SkillLevel, string> = {
  strong: "border-blue-600/40 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200",
  working: "border-zinc-300 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200",
  learning: "border-dashed border-zinc-300 bg-transparent text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
};

const LEVEL_SHORT: Record<SkillLevel, string> = {
  strong: "Strong",
  working: "Working",
  learning: "Learning",
};

export default function Skills() {
  useSEO({
    title: "Technical Skills | Jitendra Mishra",
    description:
      "Technical skills of Jitendra Mishra across React.js, TypeScript, micro-frontends, frontend system design, testing, security and delivery tooling.",
    path: "/skills",
  });

  return (
    <section className="container-page animate-fade-up max-w-5xl pt-12 md:pt-16">
      <p className="eyebrow">Technical expertise</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        A practical frontend toolkit
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">
        The labels below describe how I use each technology, without arbitrary percentages or inflated claims.
      </p>
      <div className="mt-10 space-y-10">
        {SKILL_CATEGORIES.map((category) => (
          <section key={category.title} aria-labelledby={`skill-${category.title}`}>
            <h2 id={`skill-${category.title}`} className="section-title">
              {category.title}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className={`rounded-md border px-3 py-1.5 text-sm ${LEVEL_STYLES[skill.level]}`}
                >
                  {skill.name}
                  <span className="ml-2 text-xs font-medium uppercase tracking-wide opacity-70">
                    {LEVEL_SHORT[skill.level]}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-5 border-t border-zinc-200 pt-6 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded border border-blue-600/40 bg-blue-50 dark:bg-blue-950/40" />
          Strong experience — repeated production use
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded border border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/60" />
          Working knowledge — used in production or delivery workflows
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded border border-dashed border-zinc-300 dark:border-zinc-700" />
          Currently learning — building practical depth
        </span>
      </div>
    </section>
  );
}
