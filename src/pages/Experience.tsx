import { experience } from "../data/experience.data";

export default function Experience() {
  return (
    <section className="max-w-5xl mx-auto px-6">
      <h2 className="text-3xl font-bold mb-10">
        Professional Experience
      </h2>

      {experience.map((exp) => (
        <div key={exp.company} className="mb-10">
          <h3 className="text-xl font-semibold">
            {exp.role} – {exp.company}
          </h3>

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
