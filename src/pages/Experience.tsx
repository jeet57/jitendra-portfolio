import { useEffect } from "react";
import { experience } from "../data/experience.data";
import { setSEO } from "../utils/seo";

export default function Experience() {
  useEffect(() => {
    setSEO({
      title: "Experience | Jitendra Mishra",
      description:
        "Professional experience of Jitendra Mishra, Senior Frontend Engineer — React, TypeScript, and enterprise UI systems.",
      path: "/experience",
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-10">
        Professional Experience
      </h1>

      {experience.map((exp) => (
        <div key={exp.company} className="mb-10">
          <h2 className="text-xl font-semibold">
            {exp.role} – {exp.company}
          </h2>

          <p className="text-sm text-gray-500 mb-3">
            {exp.period}
          </p>

          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {exp.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
