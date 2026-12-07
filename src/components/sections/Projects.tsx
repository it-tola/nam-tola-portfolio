import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { TechnologyIcon } from "@/components/ui/Tag";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </svg>
  );
}

const iconButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/5 text-ink transition hover:-translate-y-0.5 hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <NotebookCard key={p.slug} className="motion-card flex flex-col">
            {/* Preview: same box whether or not there is an image */}
            <div className="relative mb-4 aspect-video w-full overflow-hidden rounded border-2 border-ink bg-[#f8f5ec]">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`${p.title} preview`}
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 768px) 30vw, 100vw"
                />
              ) : (
                <div
                  className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(#cfe3f1 1px, transparent 1px), linear-gradient(90deg, #cfe3f1 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                >
                  <TechnologyIcon name={p.tags[0]} className="h-14 min-w-14 text-2xl" />
                  <span className="font-display text-lg font-bold">{p.title}</span>
                </div>
              )}
            </div>

            <h3 className="flex min-w-0 items-center gap-2 text-xl font-bold sm:text-2xl">
              <TechnologyIcon name={p.tags[0]} className="h-7 min-w-7 shrink-0 text-sm" />
              <span className="min-w-0 break-words">{p.title}</span>
            </h3>
            <p className="mt-1 flex-1 text-muted">{p.summary}</p>

            {/* Tech stack: one horizontal row, no outlines */}
            <div className="mt-4">
              <p className="font-display text-base text-margin">Built with</p>
              <ul className="-mx-1 mt-1.5 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-ink/5 py-1 pl-1.5 pr-2.5 text-sm font-medium"
                  >
                    <TechnologyIcon name={t} className="h-5 min-w-5 text-[10px]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/projects/${p.slug}`}
                className="font-semibold text-brand underline underline-offset-4"
              >
                Read the case
              </Link>

              <div className="flex items-center gap-2">
                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} source code on GitHub`}
                    title="Source code on GitHub"
                    className={iconButton}
                  >
                    <GithubIcon className="h-[18px] w-[18px]" />
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title}: ${p.demoLabel ?? "Live demo"}`}
                    title={p.demoLabel ?? "Live demo"}
                    className={iconButton}
                  >
                    <GlobeIcon className="h-[18px] w-[18px]" />
                  </a>
                )}
              </div>
            </div>
          </NotebookCard>
        ))}
      </div>
    </Section>
  );
}
