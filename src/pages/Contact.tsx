import { useEffect } from "react";
import { SITE } from "../content";
import { setSEO } from "../utils/seo";

export default function Contact() {
  useEffect(() => {
    setSEO({
      title: "Contact | Jitendra Mishra",
      description: `Get in touch with ${SITE.name}, ${SITE.title}.`,
      path: "/contact",
    });
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>

      <p className="text-gray-600 dark:text-gray-400 mb-8">
        I&apos;m open to senior frontend/UI engineer roles, consulting, and freelance
        opportunities — {SITE.openTo.toLowerCase()}.
      </p>

      <div className="space-y-4">
        <p>
          <span className="font-semibold">Email:</span>{" "}
          <a href={`mailto:${SITE.email}`} className="text-blue-600 underline">
            {SITE.email}
          </a>
        </p>

        <p>
          <span className="font-semibold">Phone:</span>{" "}
          <a href={`tel:${SITE.phone}`} className="text-blue-600 underline">
            {SITE.phone}
          </a>
        </p>

        <p>
          <span className="font-semibold">LinkedIn:</span>{" "}
          <a
            href={SITE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            linkedin.com/in/jitendra-mishra-1117025a
          </a>
        </p>

        <p>
          <span className="font-semibold">GitHub:</span>{" "}
          <a
            href={SITE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            {SITE.socials.github}
          </a>
        </p>
      </div>
    </section>
  );
}
