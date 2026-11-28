import { skills } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { Tag } from "@/components/ui/Tag";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((s) => (
          <NotebookCard key={s.group}>
            <h3 className="mb-3 text-2xl font-bold">{s.group}</h3>
            <div className="flex flex-wrap gap-2">{s.items.map((i) => <Tag key={i}>{i}</Tag>)}</div>
          </NotebookCard>
        ))}
      </div>
    </Section>
  );
}
