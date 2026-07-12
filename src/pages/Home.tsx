import { useEffect } from "react";
import { Link } from "react-router-dom";
import { setSEO } from "../utils/seo";
import ResumeButton from "../components/ResumeButton";

export default function Home() {
  // ✅ SEO for Home Page
  useEffect(() => {
    setSEO({
      title: "Jitendra Mishra | Senior Frontend Engineer (React, TypeScript)",
      description:
        "Senior Frontend Engineer with 9+ years experience building scalable, high-performance React applications using TypeScript, Redux Toolkit, and modern UI architectures.",
      path: "/",
    });
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-6  text-center">
      {/* Greeting */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        Hi, I'm <span className="text-blue-600 dark:text-blue-400">Jitendra Mishra</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-8">
  Senior Frontend Engineer with 9+ years of experience specializing in
  frontend architecture, performance optimization, and scalable UI systems
  built with React, TypeScript, and Redux Toolkit.
</p>


      {/* Primary CTA buttons */}
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <Link
          to="/experience"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition"
        >
          View Experience
        </Link>

        <Link
          to="/case-studies"
          className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg shadow-lg hover:bg-gray-800 dark:hover:bg-gray-300 transition"
        >
          View Case Studies
        </Link>

        <Link
          to="/contact"
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-6 py-3 rounded-lg shadow-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          Get in Touch
        </Link>
      </div>
      <p className="mt-6 text-sm text-gray-500">
  React · TypeScript · Redux Toolkit · React Query · Tailwind · Performance · Architecture
</p>


      {/* Resume Download */}
      <div className="mt-8">
        <ResumeButton />
      </div>
    </section>
  );
}
