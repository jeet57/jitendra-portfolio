import { Link } from "react-router-dom";
import { memo } from "react";
import type { CaseStudy } from "./caseStudies.data";

type Props = {
  study: CaseStudy;
};

function CaseStudyCard({ study }: Props) {
  return (
    <div className="border rounded-lg p-6 dark:border-gray-700 bg-white dark:bg-gray-900">
      <h3 className="text-xl font-semibold mb-1">
        {study.title}
      </h3>

      <p className="text-sm text-gray-500 mb-3">
        {study.company} · {study.role}
      </p>

      <p className="text-gray-700 dark:text-gray-300 mb-4">
        {study.problem}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {study.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <Link
          to={`/case-studies/${study.id}`}
          className="text-blue-600 dark:text-blue-400 font-medium"
        >
          View Case Study →
        </Link>

        {study.links?.live && (
          <a
            href={study.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 dark:text-gray-400 underline hover:text-gray-700 dark:hover:text-gray-200"
          >
            Live
          </a>
        )}

        {study.links?.repo && (
          <a
            href={study.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gray-500 dark:text-gray-400 underline hover:text-gray-700 dark:hover:text-gray-200"
          >
            Repo
          </a>
        )}
      </div>
    </div>
  );
}

export default memo(CaseStudyCard);
