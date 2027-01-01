import { Link } from "react-router-dom";
import { setSEO } from "../utils/seo";
import ResumeButton from "../components/ResumeButton";
import { HOME, SITE } from "../content";
import { ROUTES } from "../routes/paths";

export default function Home() {
  setSEO({
    title: "Jitendra Mishra | Senior Frontend Engineer (React, JavaScript)",
    description:
      "Senior Frontend Engineer with 10.5+ years building scalable, high-performance enterprise React applications. JavaScript, React.js, Redux, frontend architecture.",
    path: "/",
  });

  return (
    <section className="container-page animate-fade-up pt-16 md:pt-24">
      <p className="eyebrow">{SITE.location} · Open to international relocation</p>

      <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl dark:text-zinc-100">
        {HOME.headline}
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        {HOME.intro}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400">
        {HOME.expertise.map((item, index) => (
          <span key={item} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>}
            {item}
          </span>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link to={ROUTES.caseStudies} className="btn-primary">
          View Projects
        </Link>
        <ResumeButton />
        <Link to={ROUTES.contact} className="btn-secondary">
          Contact
        </Link>
      </div>

      <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
        {SITE.yearsOfExperience} years of experience · {HOME.relocationNote}
      </p>
    </section>
  );
}
