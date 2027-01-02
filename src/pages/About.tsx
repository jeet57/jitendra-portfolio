import { useSEO } from "../hooks/useSEO"
import ResumeButton from "../components/ResumeButton";
import { ABOUT, SITE } from "../content";

export default function About() {
  useSEO({
    title: "About | Jitendra Mishra",
    description:
      "About Jitendra Mishra — Senior Frontend Engineer with 10.5+ years building enterprise React applications, mentoring developers and leading frontend quality.",
    path: "/about",
  });

  return (
    <section className="container-page animate-fade-up max-w-3xl pt-12 md:pt-16">
      <p className="eyebrow">About</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Frontend engineering for enterprise products
      </h1>

      <div className="mt-8 space-y-5 leading-relaxed text-zinc-600 dark:text-zinc-400">
        <p className="text-lg text-zinc-700 dark:text-zinc-300">{ABOUT.intro}</p>
        <p>{ABOUT.journey}</p>
        <p>{ABOUT.approach}</p>
        <p>{ABOUT.collaboration}</p>
        <p>{ABOUT.architectureInterest}</p>
      </div>

      <dl className="mt-10 grid gap-4 sm:grid-cols-2">
        {ABOUT.facts.map((fact) => (
          <div key={fact.label} className="card">
            <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {fact.label}
            </dt>
            <dd className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a href={`mailto:${SITE.email}`} className="btn-primary">
          Email me
        </a>
        <ResumeButton />
      </div>
    </section>
  );
}
