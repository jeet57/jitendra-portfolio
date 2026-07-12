import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center">
      <p className="text-sm font-semibold tracking-wide text-blue-600 uppercase">
        404
      </p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900 dark:text-gray-100">
        Page not found
      </h1>
      <p className="mt-4 text-gray-600 dark:text-gray-400">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-block px-6 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
