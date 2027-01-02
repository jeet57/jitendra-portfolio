import { Link } from "react-router-dom";
import { useSEO } from "../hooks/useSEO";
import ResumeButton from "../components/ResumeButton";
import CaseStudyCard from "../features/portfolio/CaseStudyCard";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import { EXPERIENCE } from "../data/experience.data";
import { HOME, LEADERSHIP, SITE, SKILL_CATEGORIES } from "../content";
import { ROUTES } from "../routes/paths";

export default function Home() {
  useSEO({
    title: "Jitendra Mishra | Senior / Lead Frontend Engineer",
    description: "Senior / Lead Frontend Engineer with 10.5+ years building enterprise applications with React.js, Next.js, TypeScript and micro-frontends.",
    path: "/",
  });

  const featuredStudies = HOME.featuredProjectIds.map((id) => CASE_STUDIES.find((study) => study.id === id)).filter((study) => study !== undefined);

  return (
    <>
      <section className="container-page animate-fade-up pt-16 md:pt-24">
        <div className="max-w-4xl">
          <p className="eyebrow">{SITE.location} · {HOME.relocationNote}</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-zinc-900 md:text-6xl dark:text-zinc-100">
            {HOME.headline}.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-zinc-600 md:text-xl dark:text-zinc-400">{HOME.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
            {HOME.expertise.map((item, index) => (
              <span key={item} className="flex items-center gap-3">
                {index > 0 && <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>}
                {item}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to={ROUTES.caseStudies} className="btn-primary">View featured work</Link>
            <ResumeButton />
            <Link to={ROUTES.contact} className="btn-secondary">Get in touch</Link>
          </div>
          <div className="mt-7 flex flex-wrap gap-5 text-sm">
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-600 underline-offset-4 hover:text-blue-600 hover:underline dark:text-zinc-400 dark:hover:text-blue-400">LinkedIn ↗</a>
            <a href={SITE.socials.github} target="_blank" rel="noopener noreferrer" className="text-zinc-600 underline-offset-4 hover:text-blue-600 hover:underline dark:text-zinc-400 dark:hover:text-blue-400">GitHub ↗</a>
          </div>
        </div>
      </section>

      <section className="container-page mt-20 md:mt-28" aria-labelledby="highlights-title">
        <div className="border-y border-zinc-200 py-6 dark:border-zinc-800">
          <h2 id="highlights-title" className="sr-only">Professional highlights</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME.highlights.map((highlight) => (
              <div key={highlight.label}>
                <p className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{highlight.value}</p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{highlight.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page mt-20 md:mt-28" aria-labelledby="featured-title">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="featured-title" className="section-title mt-2">Enterprise systems, explained clearly</h2>
          </div>
          <Link to={ROUTES.caseStudies} className="hidden text-sm font-medium text-blue-600 hover:underline sm:block dark:text-blue-400">All case studies →</Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {featuredStudies.map((study) => <CaseStudyCard key={study.id} study={study} />)}
        </div>
        <Link to={ROUTES.caseStudies} className="mt-6 inline-block text-sm font-medium text-blue-600 hover:underline sm:hidden dark:text-blue-400">View all case studies →</Link>
      </section>

      <section className="container-page mt-20 grid gap-12 border-t border-zinc-200 pt-20 md:mt-28 md:grid-cols-[0.8fr_1.2fr] dark:border-zinc-800" aria-labelledby="expertise-title">
        <div>
          <p className="eyebrow">Technical expertise</p>
          <h2 id="expertise-title" className="section-title mt-2">A practical frontend toolkit</h2>
          <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">Strongest around React, TypeScript, frontend system design and the engineering practices that keep enterprise applications maintainable.</p>
          <Link to={ROUTES.skills} className="mt-5 inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">View all skills →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {SKILL_CATEGORIES.slice(0, 4).map((category) => (
            <div key={category.title} className="border-l border-zinc-200 pl-4 dark:border-zinc-800">
              <h3 className="font-medium text-zinc-900 dark:text-zinc-100">{category.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{category.skills.slice(0, 5).map((skill) => skill.name).join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-20 grid gap-12 border-t border-zinc-200 pt-20 md:mt-28 md:grid-cols-[0.8fr_1.2fr] dark:border-zinc-800" aria-labelledby="experience-summary-title">
        <div>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-summary-title" className="section-title mt-2">From enterprise banking to global storefronts</h2>
          <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">A decade of frontend delivery across banking, airline operations, consumer platforms and client systems.</p>
          <Link to={ROUTES.experience} className="mt-5 inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">View full experience →</Link>
        </div>
        <ol className="space-y-5">
          {EXPERIENCE.slice(0, 3).map((role) => (
            <li key={`${role.employer}-${role.period}`} className="border-l border-zinc-200 pl-4 dark:border-zinc-800">
              <p className="font-medium text-zinc-900 dark:text-zinc-100">{role.title}</p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{role.employer}{role.client ? ` · ${role.client}` : ""} · {role.period}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-20 grid gap-12 border-t border-zinc-200 pt-20 md:mt-28 md:grid-cols-[0.8fr_1.2fr] dark:border-zinc-800" aria-labelledby="leadership-summary-title">
        <div>
          <p className="eyebrow">Leadership</p>
          <h2 id="leadership-summary-title" className="section-title mt-2">Technical leadership, hands-on</h2>
          <Link to={ROUTES.leadership} className="mt-5 inline-block text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">See how I work with teams →</Link>
        </div>
        <div>
          <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">{LEADERSHIP.intro}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {LEADERSHIP.areas.slice(0, 4).map((area) => <li key={area.title} className="text-sm text-zinc-700 dark:text-zinc-300"><span className="mr-2 text-blue-600 dark:text-blue-400">/</span>{area.title}</li>)}
          </ul>
        </div>
      </section>

      <section className="container-page mt-20 pb-20 md:mt-28 md:pb-28" aria-labelledby="contact-cta-title">
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-8 md:p-12 dark:border-zinc-800 dark:bg-zinc-900/60">
          <p className="eyebrow">Next conversation</p>
          <h2 id="contact-cta-title" className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Looking for frontend ownership that scales?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">I am open to Senior and Lead Frontend Engineer roles with international product teams, including relocation and employer-sponsored visa opportunities.</p>
          <Link to={ROUTES.contact} className="btn-primary mt-7">Start a conversation</Link>
        </div>
      </section>
    </>
  );
}
