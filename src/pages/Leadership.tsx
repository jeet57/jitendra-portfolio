import { LEADERSHIP } from "../content/leadership";
import { useSEO } from "../hooks/useSEO"

export default function Leadership() {
  useSEO({
    title: "Leadership & Collaboration | Jitendra Mishra",
    description:
      "How Jitendra Mishra works with teams — mentoring developers, leading code reviews, architecture discussions and cross-functional collaboration.",
    path: "/leadership",
  });

  return (
    <section className="container-page animate-fade-up max-w-3xl pt-12 md:pt-16">
      <p className="eyebrow">Leadership & Collaboration</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Technical leadership, hands-on
      </h1>
      <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{LEADERSHIP.intro}</p>

      <div className="mt-10 space-y-4">
        {LEADERSHIP.areas.map((area) => (
          <article key={area.title} className="card">
            <h2 className="font-semibold text-zinc-900 dark:text-zinc-100">{area.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {area.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
