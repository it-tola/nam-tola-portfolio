import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="space-y-4 rounded-md bg-paper/90 p-1 text-lg">
        {profile.about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </Section>
  );
}
