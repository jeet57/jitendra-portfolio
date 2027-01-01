import { SITE } from "../content";

export default function ResumeButton({ className = "btn-secondary" }: { className?: string }) {
  return (
    <a
      href={SITE.resumeUrl}
      download="Jitendra-Mishra-Resume.pdf"
      aria-label="Download Jitendra Mishra's resume as a PDF"
      className={className}
    >
      Download Resume
    </a>
  );
}
