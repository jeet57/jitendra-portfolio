import { useSEO } from "../hooks/useSEO"
import ResumeButton from "../components/ResumeButton";
import { CONTACT, SITE } from "../content";

export default function Contact() {
  useSEO({
    title: "Contact | Jitendra Mishra",
    description: `Get in touch with ${SITE.name}, ${SITE.title}. Open to Senior and Lead Frontend Engineer roles with international relocation.`,
    path: "/contact",
  });

  return (
    <section className="container-page animate-fade-up max-w-3xl pt-12 md:pt-16">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-100">
        Let&apos;s talk
      </h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600 dark:text-zinc-400">{CONTACT.intro}</p>

      <dl className="mt-10 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <dt className="w-24 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Email
          </dt>
          <dd>
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
            >
              {SITE.email}
            </a>
          </dd>
        </div>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <dt className="w-24 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            LinkedIn
          </dt>
          <dd>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
            >
              linkedin.com/in/jitendra-mishra-1117025a
            </a>
          </dd>
        </div>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <dt className="w-24 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            GitHub
          </dt>
          <dd>
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
            >
              github.com/jeet57
            </a>
          </dd>
        </div>

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <dt className="w-24 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Resume
          </dt>
          <dd>
            <ResumeButton className="text-sm font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400" />
          </dd>
        </div>
      </dl>

      <p className="mt-10 text-sm text-zinc-500 dark:text-zinc-400">
        Based in {SITE.location} · {SITE.availability}
      </p>
    </section>
  );
}
