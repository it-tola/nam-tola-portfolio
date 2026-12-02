import Image from "next/image";
import profileImg from "@/assets/proile.png";
import { profile } from "@/data/profile";
import { NotebookCard } from "@/components/ui/NotebookCard";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-8 pt-16 md:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="font-display text-xl text-margin">Hi, I&apos;m {profile.name}</p>
        <h1 className="mt-2 text-5xl font-bold md:text-6xl">
          <span className="marker">{profile.role}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{profile.tagline}</p>
        <div className="mt-7 flex flex-wrap gap-4">
          <a href="#projects" className="btn btn-brand">See my projects</a>
          <a
            href="/namtola-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn group inline-flex items-center gap-2 bg-white/90"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M12 18v-6m0 6-3-3m3 3 3-3" />
            </svg>
            View my CV
          </a>
        </div>
      </div>

      <div className="space-y-6">
        <NotebookCard tape className="mx-auto max-w-[260px] -rotate-2 p-3">
          <div className="relative overflow-hidden rounded border-2 border-ink bg-[#f8f5ec]">
            <Image
              src={profileImg}
              alt={`${profile.name} profile photo`}
              priority
              className="aspect-[3/4] w-full object-cover object-[center_18%] contrast-[1.03] saturate-[0.88] sepia-[0.12]"
            />
            {/* Subtle warm paper tint + inner vignette to match notebook surface */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#f4efe1]/35 via-transparent to-[#f4efe1]/20 ring-1 ring-inset ring-ink/10"
            />
          </div>
          <p className="mt-2 text-center font-display text-lg font-bold">{profile.name}</p>
        </NotebookCard>

        <NotebookCard tape className="rotate-1">
          <h2 className="text-2xl font-bold">Quick notes</h2>
          <ul className="mt-2 list-disc pl-5 text-muted">
            {profile.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </NotebookCard>
      </div>
    </section>
  );
}