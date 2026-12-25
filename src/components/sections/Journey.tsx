import { journey } from "@/data/profile";
import { Section } from "@/components/ui/Section";

export function Journey() {
  return (
    <Section id="journey" title="My journey">
      <ol className="ml-2 space-y-8 border-l-2 border-dashed border-ink pl-6 sm:pl-8">
        {journey.map((j) => (
          <li key={j.title + j.period} className="relative">
            <span
              className="absolute -left-8.25 top-2 h-4 w-4 rounded-full border-2 border-ink bg-marker sm:-left-[41px]"
              aria-hidden
            />
            <p className="font-display text-lg text-margin">{j.period}</p>
            <h3 className="wrap-break-words text-xl font-bold sm:text-2xl">
              {j.title}, {j.org}
            </h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-muted">
              {j.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
