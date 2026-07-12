import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import { setSEO } from "../utils/seo";

export default function CaseStudyDetail() {
  const { id } = useParams();
  const study = CASE_STUDIES.find((s) => s.id === id);

  useEffect(() => {
    if (!study) return;
    setSEO({
      title: `${study.title} | Case Study`,
      description: study.problem,
      path: `/case-studies/${study.id}`,
    });
  }, [study]);

  if (!study) {
    return <p className="max-w-6xl mx-auto px-6 py-24">Case study not found.</p>;
  }

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold">{study.title}</h1>

      <p className="text-gray-500 mb-6">
        {study.company} · {study.role} · {study.duration}
      </p>

      {(study.links?.live || study.links?.repo) && (
        <div className="flex gap-4 mb-10">
          {study.links?.live && (
            <a
              href={study.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline font-medium"
            >
              View Live →
            </a>
          )}
          {study.links?.repo && (
            <a
              href={study.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline font-medium"
            >
              View Repo →
            </a>
          )}
        </div>
      )}

      <div className="mb-2">
        <h3 className="font-semibold mb-2">Problem</h3>
        <p>{study.problem}</p>
      </div>

      <div className="mb-2">
        <h3 className="font-semibold mb-2">Solution</h3>
        <p>{study.solution}</p>
      </div>

      <div className="mb-2">
        <h3 className="font-semibold mb-2">Impact</h3>
        <ul className="list-disc pl-5 space-y-1">
          {study.impact.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
