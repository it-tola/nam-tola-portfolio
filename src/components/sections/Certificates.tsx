import { certificates } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";

export function Certificates() {
  return (
    <Section id="certificates" title="Certificates">
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {certificates.map((c) => (
          <NotebookCard key={c.title} tape>
            <h3 className="text-xl font-bold">{c.title}</h3>
            <p className="text-muted">{c.issuer}, {c.year}</p>
            <a
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-semibold text-brand underline underline-offset-4"
            >
              View credential
            </a>
          </NotebookCard>
        ))}
      </div>
    </Section>
  );
}
