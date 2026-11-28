import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-lg">
          <p>Have a project or a question? Write me a note and I will reply by email.</p>
          <div className="space-y-1 text-base">
            <p><span className="font-semibold">Phone:</span> {profile.phone}</p>
            <p><span className="font-semibold">Email:</span> {profile.email}</p>
            <p><span className="font-semibold">Location:</span> {profile.location}</p>
            <p>
              <span className="font-semibold">Website:</span>{" "}
              <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">
                {profile.websiteLabel}
              </a>
            </p>
          </div>
          <NotebookCard className="bg-paper/90 p-4 text-sm">
            <h3 className="text-xl font-bold">Reference</h3>
            <p className="mt-1 font-semibold">{profile.reference.name}</p>
            <p className="text-muted">{profile.reference.role}</p>
            <p className="mt-1 text-muted">Phone: {profile.reference.phone}</p>
            <p className="text-muted">Email: {profile.reference.email}</p>
          </NotebookCard>
        </div>
        <NotebookCard tape><ContactForm /></NotebookCard>
      </div>
    </Section>
  );
}
