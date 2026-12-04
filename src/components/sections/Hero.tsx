import Image from "next/image";
import profileImg from "@/assets/proile.png";
import { profile } from "@/data/profile";
import { NotebookCard } from "@/components/ui/NotebookCard";

// Inline SVG brand icons: no CDN, no network request, no next.config changes.
// Replace the href values with your real links.
const socials = [
  {
    label: "Telegram",
    href: "https://t.me/tola_nam",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#229ED9" />
        <path
          fill="#fff"
          d="M16.906 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nam-tola-927300388/",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#0A66C2" />
        <g fill="#fff">
          <path d="M4.5 9.5h3v10h-3z" />
          <circle cx="6" cy="6" r="1.8" />
          <path d="M10 9.5h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.6 1.9 3.6 4.4v5.8h-3v-5.1c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5.2H10z" />
        </g>
      </svg>
    ),
  },
  {
    label: "Email",
    href: "namtola.dev@gmail.com",
    external: false,
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-full w-full"
        aria-hidden="true"
        fill="none"
        stroke="#EA4335"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
        <path d="m3 6.5 9 7 9-7" />
      </svg>
    ),
  },
];

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-32 md:grid-cols-[1.3fr_1fr]">
      <div className="motion-hero">
        <p className="font-display text-xl text-margin">Hi, I&apos;m {profile.name}</p>
        <h1 className="mt-2 text-5xl font-bold md:text-6xl">
          <span className="marker">{profile.role}</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{profile.tagline}</p>

        {/* Primary actions: forced inline-flex row so the icon stays beside the label */}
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

        {/* Social icons */}
        <ul className="mt-12 flex flex-row items-center gap-4">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={s.label}
                title={s.label}
                className="block h-7 w-7 transition-transform hover:-translate-y-0.5 focus-visible:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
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