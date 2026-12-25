import Link from "next/link";
import { projects } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { TechnologyIcon } from "@/components/ui/Tag";
import { ProjectImageLightbox } from "@/components/ui/ProjectImageLightbox";

type Project = (typeof projects)[number];

const MAX_TAGS = 5;

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
    >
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

// Sits above the card-wide link so it stays clickable
const action =
  "relative z-10 inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

function Preview({ project: p, wide }: { project: Project; wide: boolean }) {
  return (
    // A print taped into the notebook; it straightens when you point at the card
    <div
      className={`relative transition-transform duration-300 group-hover:rotate-0 motion-reduce:transition-none ${
        wide ? "-rotate-1" : "rotate-[0.6deg]"
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 z-1 h-6 w-24 -translate-x-1/2 -rotate-3 bg-[#f4d35e]/70"
      />
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#f8f5ec] border-0 shadow-none">
        {p.image ? (
          <ProjectImageLightbox
            image={p.image}
            title={p.title}
            fill
            className="h-full w-full overflow-hidden rounded-lg"
            imageClassName="object-cover object-top transition-[object-position] duration-[3000ms] ease-in-out group-hover:object-bottom motion-reduce:transition-none"
            sizes={
              wide
                ? "(min-width: 1024px) 540px, (min-width: 768px) calc(100vw - 3rem), calc(100vw - 2rem)"
                : "(min-width: 768px) 45vw, calc(100vw - 2rem)"
            }
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              backgroundImage:
                "linear-gradient(#cfe3f1 1px, transparent 1px), linear-gradient(90deg, #cfe3f1 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <TechnologyIcon
              name={p.tags[0]}
              className="h-20 min-w-20 text-3xl"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({
  project: p,
  wide,
}: {
  project: Project;
  wide: boolean;
}) {
  const hidden = p.tags.length - MAX_TAGS;

  return (
    <NotebookCard className="motion-card group relative flex h-full flex-col !border-0 !ring-0 !outline-none !shadow-none hover:!border-0 hover:!ring-0 hover:!outline-none hover:!shadow-none transition-colors duration-200 hover:bg-black/[0.02]">
      <div
        className={`flex h-full min-w-0 flex-col gap-6 pt-2 ${
          wide
            ? "lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-10"
            : ""
        }`}
      >
        <Preview project={p} wide={wide} />

        <div className="flex min-w-0 flex-1 flex-col">
          <h3
            className={`font-display font-bold ${wide ? "text-3xl sm:text-4xl" : "text-2xl"}`}
          >
            {/* ::after stretches this link over the whole card */}
            <Link
              href={`/projects/${p.slug}`}
              className="break-words decoration-brand decoration-4 underline-offset-4 after:absolute after:inset-0 group-hover:underline focus-visible:underline"
            >
              {p.title}
            </Link>
          </h3>
          <p className={`mt-2 text-muted ${wide ? "text-lg" : ""}`}>
            {p.summary}
          </p>

          <ul
            aria-label="Built with"
            className="mt-4 flex flex-wrap gap-x-4 gap-y-2"
          >
            {p.tags.slice(0, MAX_TAGS).map((t) => (
              <li
                key={t}
                className="inline-flex items-center gap-1.5 text-sm font-medium"
              >
                <TechnologyIcon name={t} className="h-5 min-w-5 text-[10px]" />
                {t}
              </li>
            ))}
            {hidden > 0 && (
              <li className="text-sm text-muted">{hidden} more</li>
            )}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title}: ${p.demoLabel ?? "Live demo"}`}
                className={`${action} bg-brand text-white hover:opacity-90`}
              >
                <GlobeIcon className="h-4 w-4" />
                {p.demoLabel ?? "Live demo"}
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} source code on GitHub`}
                className={`${action} bg-ink/5 text-ink hover:bg-ink/10`}
              >
                <GithubIcon className="h-4 w-4" />
                Code
              </a>
            )}
            <span
              aria-hidden="true"
              className="ml-auto text-sm font-semibold text-brand"
            >
              Read the case
            </span>
          </div>
        </div>
      </div>
    </NotebookCard>
  );
}

export function Projects() {
  const oddRest = (projects.length - 1) % 2 === 1;

  return (
    <Section id="projects" title="Projects">
      <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => {
          // First project leads; a lone last card also spans the row
          const wide = i === 0 || (oddRest && i === projects.length - 1);
          return (
            <div
              key={p.slug}
              className={`min-w-0 ${wide ? "md:col-span-2" : ""}`}
            >
              <ProjectCard project={p} wide={wide} />
            </div>
          );
        })}
      </div>
    </Section>
  );
}
