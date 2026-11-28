import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 rounded-md bg-paper/90 p-1 text-lg">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <NotebookCard tape>
          <h3 className="text-2xl font-bold">Personal info</h3>
          <dl className="mt-3 space-y-1.5 text-sm">
            {profile.personalDetails.map((item) => (
              <div key={item.label} className="flex justify-between gap-4 border-b border-dashed border-grid pb-1">
                <dt className="font-semibold text-ink">{item.label}</dt>
                <dd className="text-muted">{item.value}</dd>
              </div>
            ))}
          </dl>
        </NotebookCard>
      </div>
    </Section>
  );
}
