import Image from "next/image";
import profileImg from "@/assets/proile.png";
import { profile } from "@/data/profile";
import { NotebookCard } from "@/components/ui/NotebookCard";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-8 pt-16 md:grid-cols-[1.3fr_1fr]">
      <div className="motion-hero">
        <p className="font-display text-xl text-margin">Hi, I&apos;m {profile.name}</p>
        <h1 className="mt-2 text-5xl font-bold md:text-6xl">
          <span className="marker">{profile.role}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{profile.tagline}</p>

        {/* Both buttons: forced inline-flex row so the icon stays beside the label */}
        <div className="mt-7 flex flex-row flex-nowrap items-center gap-2 sm:gap-3">
          <a
            href="#projects"
            className="btn btn-sm btn-brand !inline-flex !w-auto !flex-row !items-center !justify-center !gap-2 whitespace-nowrap px-3 text-sm sm:px-4"
          >
            See my projects
          </a>

          <a
            href="/namtola-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm group !inline-flex !w-auto !flex-row !items-center !justify-center !gap-2 whitespace-nowrap bg-white/90 px-3 text-sm sm:px-4"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M12 18v-6m0 6-3-3m3 3 3-3" />
            </svg>
            View my CV
          </a>
        </div>
      </div>

      <div>
        <NotebookCard tape className="motion-hero-card motion-card mx-auto max-w-[260px] -rotate-2 p-3">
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
      </div>
    </section>
  );
}