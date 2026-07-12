import { useEffect } from "react";
import CaseStudyCard from "../features/portfolio/CaseStudyCard";
import { CASE_STUDIES } from "../features/portfolio/caseStudies.data";
import { setSEO } from "../utils/seo";

export default function CaseStudies() {
  useEffect(() => {
    setSEO({
      title: "Case Studies | Jitendra Mishra",
      description:
        "Enterprise React case studies focusing on performance, architecture, and scalability.",
      path: "/case-studies",
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-10">Case Studies</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {CASE_STUDIES.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>
    </section>
  );
}
