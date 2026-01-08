export default function ResumeButton() {
    return (
      <a
        href="/resume.pdf"
        download
        className="inline-block px-6 py-3 border rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        Download Resume
      </a>
    );
  }
  