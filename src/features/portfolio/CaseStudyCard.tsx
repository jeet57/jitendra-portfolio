import { Link } from "react-router-dom";
import { memo } from "react";
import type { CaseStudy } from "./caseStudies.data";

type Props = {
  study: CaseStudy;
};

function CaseStudyCard({ study }: Props) {
  return (
    <Link
      to={`/case-studies/${study.id}`}
      className="group flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-6 transition-colors hover:border-blue-500/60 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500/60"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">{study.client}</p>
          <h3 className="mt-2 text-lg font-semibold leading-snug text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
            {study.title}
          </h3>
        </div>
        <span aria-hidden="true" className="text-lg text-zinc-400 transition-transform group-hover:translate-x-1 dark:text-zinc-600">↗</span>
      </div>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{study.employer} · {study.duration}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{study.summary}</p>
      <p className="mt-4 border-l-2 border-blue-600/50 pl-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
        <span className="font-medium">Challenge:</span> {study.challenge}
      </p>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {study.tech.slice(0, 5).map((technology) => <span key={technology} className="tag">{technology}</span>)}
      </div>
      <span className="mt-5 text-sm font-medium text-blue-600 dark:text-blue-400">Read case study →</span>
    </Link>
  );
}

export default memo(CaseStudyCard);
