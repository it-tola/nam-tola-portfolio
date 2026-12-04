import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { Tag, TechnologyIcon } from "@/components/ui/Tag";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <NotebookCard key={p.slug} className="motion-card flex flex-col">
            {p.image && (
              <Image
                src={p.image}
                alt={`${p.title} dashboard preview`}
                className="mb-4 aspect-video w-full rounded border-2 border-ink object-cover object-top"
                sizes="(min-width: 768px) 30vw, 100vw"
              />
            )}
            <h3 className="flex items-center gap-2 text-2xl font-bold">
              <TechnologyIcon name={p.tags[0]} className="h-7 min-w-7 text-sm" />
              {p.title}
            </h3>
            <p className="mt-1 flex-1 text-muted">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-4 flex flex-wrap gap-4">
              <Link href={`/projects/${p.slug}`} className="font-semibold text-brand underline underline-offset-4">Read the case</Link>
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4 hover:text-brand">
                  {p.demoLabel ?? "Live demo"}
                </a>
              )}
            </div>
          </NotebookCard>
        ))}
      </div>
    </Section>
  );
}
