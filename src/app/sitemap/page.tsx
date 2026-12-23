import type { Metadata } from "next";
import Link from "next/link";
import { certificates, nav, profile, projects } from "@/data/profile";

export const metadata: Metadata = {
  title: "Sitemap",
  description: `Browse all pages, projects, and credentials on ${profile.name}'s portfolio.`,
  alternates: { canonical: "/sitemap" },
};

const linkClass =
  "inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4 hover:text-ink";

export default function SitemapPage() {
  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-muted">
        Browse the portfolio
      </p>
      <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
        <span className="marker">Sitemap</span>
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        Find portfolio sections, project details, and downloadable credentials.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <section aria-labelledby="pages-heading">
          <h2 id="pages-heading" className="font-display text-2xl font-bold">
            Pages
          </h2>
          <ul className="mt-3 divide-y divide-ink/15">
            <li>
              <Link href="/" className={linkClass}>Home</Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="font-display text-2xl font-bold">
            Projects
          </h2>
          <ul className="mt-3 divide-y divide-ink/15">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`} className={linkClass}>
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="credentials-heading">
          <h2 id="credentials-heading" className="font-display text-2xl font-bold">
            Credentials
          </h2>
          <ul className="mt-3 divide-y divide-ink/15">
            {certificates.map((certificate) => (
              <li key={certificate.href}>
                <a href={certificate.href} className={linkClass}>
                  {certificate.title}
                </a>
              </li>
            ))}
            <li>
              <a href="/namtola-cv.pdf" className={linkClass}>Download CV</a>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
