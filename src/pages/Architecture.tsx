import { ARCHITECTURE_NOTES, BASIS_LABELS } from "../content/architectureNotes";
import { useSEO } from "../hooks/useSEO"

const BASIS_STYLES = {
  production: "border-green-600/40 bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-300",
  experiment: "border-amber-600/40 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
  learning: "border-zinc-300 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300",
} as const;

export default function Architecture() {
  useSEO({
    title: "Frontend Architecture & Engineering | Jitendra Mishra",
    description:
      "Architecture notes and engineering articles by Jitendra Mishra — React rendering, state management, scalable frontend architecture and accessibility, with experience basis clearly labelled.",
    path: "/architecture",
  });

  return (
    <section className="container-page animate-fade-up max-w-4xl pt-12 md:pt-16">
      <p className="eyebrow">Architecture & Engineering</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Notes on Frontend Architecture
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">
        Engineering notes drawn from production systems and ongoing study. Every note is labelled
        with its basis: production experience, personal experiment, or learning project.
      </p>

      <div className="mt-10 space-y-4">
        {ARCHITECTURE_NOTES.map((note) => (
          <article key={note.id} className="card">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{note.title}</h2>
              <span className={`ml-auto rounded-full border px-2.5 py-0.5 text-xs font-medium ${BASIS_STYLES[note.basis]}`}>
                {BASIS_LABELS[note.basis]}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {note.topic}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{note.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
