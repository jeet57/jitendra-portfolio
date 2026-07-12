import { SITE } from "../content";

export default function ResumeButton() {
  return (
    <a
      href={SITE.resumeUrl}
      download="Jitendra-Mishra-Resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Jitendra Mishra's resume as a PDF"
      className="inline-block px-6 py-3 border rounded-md font-medium text-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      Download Resume
    </a>
  );
}
