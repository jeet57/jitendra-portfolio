import { setSEO } from "../utils/seo";
import { LEVEL_LABELS, SKILL_CATEGORIES } from "../content/skills";
import type { SkillLevel } from "../content/skills";

const LEVEL_STYLES: Record<SkillLevel, string> = {
  expert: "border-blue-600/40 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200",
  proficient:
    "border-zinc-300 bg-zinc-50 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200",
  familiar:
    "border-dashed border-zinc-300 bg-transparent text-zinc-600 dark:border-zinc-700 dark:text-zinc-400",
};

export default function Skills() {
  setSEO({
    title: "Technical Expertise | Jitendra Mishra",
    description:
      "Technical expertise of Jitendra Mishra — JavaScript, React.js, Redux and frontend engineering practices, with honest proficiency levels.",
    path: "/skills",
  });

  return (
    <section className="container-page animate-fade-up max-w-4xl pt-12 md:pt-16">
      <p className="eyebrow">Technical Expertise</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Skills, honestly levelled
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">
        Proficiency levels reflect real production experience, not aspiration. Expert means daily
        use with deep production experience; proficient means regular production use; familiar means
        working knowledge with growing depth.
      </p>

      <div className="mt-10 space-y-10">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title}>
            <h2 className="section-title">{category.title}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  title={LEVEL_LABELS[skill.level]}
                  className={`rounded-md border px-3 py-1.5 text-sm ${LEVEL_STYLES[skill.level]}`}
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-6 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded border border-blue-600/40 bg-blue-50 dark:bg-blue-950/40" />
          Expert
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded border border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/60" />
          Proficient
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-3 w-3 rounded border border-dashed border-zinc-300 dark:border-zinc-700" />
          Familiar
        </span>
      </div>
    </section>
  );
}
