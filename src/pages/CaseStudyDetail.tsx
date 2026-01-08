import {useEffect} from "react"
import { useParams } from "react-router-dom";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import { setSEO } from "../utils/seo";

export default function CaseStudyDetail() {
  const { id } = useParams();
  const study = CASE_STUDIES.find((s) => s.id === id);

  useEffect(() => {
    setSEO({
      title: `${study?.title} | Case Study`,
      description: study?.problem,
    });
  }, [study]);

  if (!study) {
    return <p className="p-6">Case study not found.</p>;
  }

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold">{study.title}</h1>

      <p className="text-gray-500 mb-10">
        {study?.company} · {study?.role} · {study?.duration}
      </p>

      <div className="mb-2">
        <h3 className="font-semibold mb-2">Problem</h3>
        <p>{study?.problem}</p>
      </div>

      <div className="mb-2">
        <h3 className="font-semibold mb-2">Solution</h3>
        <p>{study?.solution}</p>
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

