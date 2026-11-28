import Link from "next/link";
import { projects } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { Tag } from "@/components/ui/Tag";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <NotebookCard key={p.slug} className="flex flex-col">
            <h3 className="text-2xl font-bold">{p.title}</h3>
            <p className="mt-1 flex-1 text-muted">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            <div className="mt-4 flex flex-wrap gap-4">
              <Link href={`/projects/${p.slug}`} className="font-semibold text-brand underline underline-offset-4">Read the case</Link>
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-4 hover:text-brand">
                  Live demo
                </a>
              )}
            </div>
          </NotebookCard>
        ))}
      </div>
    </Section>
  );
}
