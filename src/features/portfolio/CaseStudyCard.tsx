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
      className="card group flex flex-col hover:border-zinc-400 dark:hover:border-zinc-600"
    >
      <h3 className="text-lg font-semibold leading-snug text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
        {study.title}
      </h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        {study.company} · {study.duration}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {study.summary}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {study.tech.slice(0, 4).map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <span className="mt-4 text-sm font-medium text-blue-600 dark:text-blue-400">
        Read case study →
      </span>
    </Link>
  );
}

export default memo(CaseStudyCard);
