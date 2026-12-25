import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/profile";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { Tag, TechnologyIcon } from "@/components/ui/Tag";
import { ProjectImageLightbox } from "@/components/ui/ProjectImageLightbox";

export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const url = `/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.summary,
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const projectNumber = projects.findIndex((item) => item.slug === p.slug) + 1;
  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/#projects"
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand underline underline-offset-4"
      >
        <span aria-hidden="true">←</span> Back to projects
      </Link>

      <section className="mt-5 grid min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-12">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-muted">
            Project {String(projectNumber).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </p>
          <h1 className="mt-3 flex min-w-0 items-start gap-3 text-4xl font-bold leading-tight sm:text-5xl">
            <TechnologyIcon
              name={p.tags[0]}
              className="mt-1 h-9 min-w-9 shrink-0 text-base sm:h-11 sm:min-w-11"
            />
            <span className="marker min-w-0 wrap-break-word">{p.title}</span>
          </h1>
          <p className="mt-3 wrap-break-word font-display text-lg text-margin sm:text-xl">
            {p.role} · {p.year}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg bg-purple-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-purple-600 hover:shadow-md hover:shadow-purple-700/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 active:scale-[0.98]"
              >
                <span>{p.demoLabel ?? "Live demo"}</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            )}

            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                {/* Optional GitHub / Code Icon */}
                <svg
                  className="h-4 w-4 text-slate-500 dark:text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                <span>Source code</span>
              </a>
            )}
          </div>
        </div>

        {p.image ? (
          <div className="relative min-w-0 pt-3">
            <span aria-hidden="true" className="tape" />
            <div className="overflow-hidde bg-white">
              <ProjectImageLightbox
                image={p.image}
                title={p.title}
                className="block h-auto w-full"
                imageClassName="h-auto w-full object-contain"
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
            <p className="mt-2 text-right font-display text-sm text-muted">
              A closer look at the project
            </p>
          </div>
        ) : (
          <div className="flex aspect-4/3 items-center justify-center border-2 border-dashed border-ink/30 bg-ink/5 p-6 text-center">
            <div>
              <TechnologyIcon
                name={p.tags[0]}
                className="mx-auto h-14 min-w-14 text-2xl"
              />
              <p className="mt-3 font-display text-2xl font-bold">{p.title}</p>
            </div>
          </div>
        )}
      </section>

      <div className="my-10 border-t-2 border-dashed border-ink/30 sm:my-14" />

      <section className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(260px,.8fr)] md:gap-12">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold">
            <span className="text-margin">//</span> The idea
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {p.description}
          </p>
          <div className="mt-8">
            <h2 className="font-display text-2xl font-bold">
              <span className="text-margin">//</span> Highlights
            </h2>
            <ul className="mt-3 space-y-3 text-muted">
              {p.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="font-bold text-brand" aria-hidden="true">
                    →
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <NotebookCard tape className="min-w-0 self-start">
          <h2 className="font-display text-2xl font-bold">Built with</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        </NotebookCard>
      </section>
    </article>
  );
}
