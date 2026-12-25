import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { NotebookCard } from "@/components/ui/NotebookCard";

// Edit these to match you. "Focus" is taken from your profile role.
const facts = [
  { label: "Focus", value: profile.role },
  { label: "Stack", value: "React, Next.js, TypeScript" },
  { label: "Currently", value: "Building and shipping side projects" },
  { label: "Open to", value: "Full-time roles and freelance work" },
];

export function About() {
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" title="About me">
      <div className="grid min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-10">
        {/* Left: professional summary */}
        <div>
          <p className="text-[16px] font-medium leading-relaxed">{lead}</p>

          {rest.length > 0 && (
            <div className="mt-4 max-w-prose space-y-4 text-lg leading-relaxed text-muted">
              {rest.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <div
                key={f.label}
                className="rounded border-2 border-ink bg-white px-4 py-3"
              >
                <dt className="font-display text-base text-margin">
                  {f.label}
                </dt>
                <dd className="mt-0.5 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: animated illustration */}
        <div>
          <NotebookCard
            tape
            className="mx-auto w-full max-w-[380px] rotate-1 p-4"
          >
            <DevIllustration />
            <p className="mt-2 text-center font-display text-lg font-bold">
              Code, coffee, repeat.
            </p>
          </NotebookCard>
        </div>
      </div>
    </Section>
  );
}

function DevIllustration() {
  return (
    <svg
      viewBox="0 0 400 340"
      role="img"
      aria-label="Illustration of a laptop with code being typed, a coffee mug and floating code symbols"
      className="h-auto w-full text-ink"
    >
      <style>{`
        .about-ill-line {
          transform-box: fill-box;
          transform-origin: left center;
          animation: about-ill-type 9s steps(14, end) infinite both;
        }
        .about-ill-cursor { animation: about-ill-blink 1s steps(1, end) infinite; }
        .about-ill-float { animation: about-ill-float 4.5s ease-in-out infinite; }
        .about-ill-steam { animation: about-ill-steam 3s ease-in-out infinite; }
        .about-ill-twinkle {
          transform-box: fill-box;
          transform-origin: center;
          animation: about-ill-twinkle 2.8s ease-in-out infinite;
        }
        .about-ill-spin {
          transform-box: fill-box;
          transform-origin: center;
          animation: about-ill-spin 60s linear infinite;
        }
        @keyframes about-ill-type {
          0%, 4% { transform: scaleX(0); }
          22%, 80% { transform: scaleX(1); }
          92%, 100% { transform: scaleX(0); }
        }
        @keyframes about-ill-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes about-ill-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes about-ill-steam {
          0% { opacity: 0; transform: translateY(6px); }
          50% { opacity: 0.8; }
          100% { opacity: 0; transform: translateY(-8px); }
        }
        @keyframes about-ill-twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes about-ill-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .about-ill-line, .about-ill-cursor, .about-ill-float,
          .about-ill-steam, .about-ill-twinkle, .about-ill-spin {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background blob + slow rotating dashed ring */}
      <path
        d="M60 190c-20-60 30-130 110-140s170 10 190 80-20 130-100 150S80 250 60 190z"
        fill="#fff3b0"
        opacity=".7"
      />
      <circle
        className="about-ill-spin"
        cx="200"
        cy="170"
        r="152"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".18"
        strokeWidth="2"
        strokeDasharray="6 9"
      />

      {/* Laptop: hard shadow, screen, base */}
      <rect
        x="76"
        y="106"
        width="260"
        height="164"
        rx="12"
        fill="currentColor"
      />
      <rect
        x="70"
        y="100"
        width="260"
        height="164"
        rx="12"
        fill="#fffdf6"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path d="M70 124h260" stroke="currentColor" strokeWidth="3" />
      <circle cx="88" cy="112" r="4" fill="#ef4444" />
      <circle cx="102" cy="112" r="4" fill="#f59e0b" />
      <circle cx="116" cy="112" r="4" fill="#22c55e" />
      <path
        d="M50 264h300l-12 22H62z"
        fill="#e8e2d0"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="172"
        y="264"
        width="56"
        height="6"
        rx="3"
        fill="currentColor"
        opacity=".35"
      />

      {/* Code lines: typed in one after another */}
      <g className="about-ill-line" style={{ animationDelay: "0s" }}>
        <rect x="92" y="136" width="56" height="8" rx="4" fill="#2d46c9" />
        <rect x="156" y="136" width="96" height="8" rx="4" fill="#94a3b8" />
      </g>
      <g className="about-ill-line" style={{ animationDelay: "0.7s" }}>
        <rect x="108" y="156" width="80" height="8" rx="4" fill="#16a34a" />
        <rect x="196" y="156" width="60" height="8" rx="4" fill="#f59e0b" />
      </g>
      <g className="about-ill-line" style={{ animationDelay: "1.4s" }}>
        <rect x="108" y="176" width="120" height="8" rx="4" fill="#94a3b8" />
        <rect x="236" y="176" width="40" height="8" rx="4" fill="#2d46c9" />
      </g>
      <g className="about-ill-line" style={{ animationDelay: "2.1s" }}>
        <rect x="108" y="196" width="50" height="8" rx="4" fill="#ef4444" />
        <rect x="166" y="196" width="84" height="8" rx="4" fill="#94a3b8" />
      </g>
      <g className="about-ill-line" style={{ animationDelay: "2.8s" }}>
        <rect x="92" y="216" width="30" height="8" rx="4" fill="#2d46c9" />
      </g>
      <rect
        className="about-ill-cursor"
        x="92"
        y="236"
        width="8"
        height="14"
        fill="currentColor"
      />

      {/* Desk line */}
      <path
        d="M20 292h360"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeOpacity=".5"
      />

      {/* Coffee mug + steam */}
      <rect
        x="356"
        y="258"
        width="28"
        height="30"
        rx="5"
        fill="#fff"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M384 266h4a6 6 0 0 1 0 14h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        d="M361 266h18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path
          className="about-ill-steam"
          style={{ animationDelay: "0s" }}
          d="M364 250c-4-5 4-8 0-13"
        />
        <path
          className="about-ill-steam"
          style={{ animationDelay: "0.5s" }}
          d="M371 250c-4-5 4-8 0-13"
        />
        <path
          className="about-ill-steam"
          style={{ animationDelay: "1s" }}
          d="M378 250c-4-5 4-8 0-13"
        />
      </g>

      {/* Floating chips */}
      <g className="about-ill-float" style={{ animationDelay: "0s" }}>
        <rect
          x="14"
          y="62"
          width="64"
          height="40"
          rx="10"
          fill="#2d46c9"
          stroke="currentColor"
          strokeWidth="3"
        />
        <text
          x="46"
          y="88"
          textAnchor="middle"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="17"
          fontWeight="700"
          fill="#fff"
        >
          {"</>"}
        </text>
      </g>
      <g className="about-ill-float" style={{ animationDelay: "1.2s" }}>
        <rect
          x="318"
          y="44"
          width="62"
          height="40"
          rx="10"
          fill="#ffd84d"
          stroke="currentColor"
          strokeWidth="3"
        />
        <text
          x="349"
          y="71"
          textAnchor="middle"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="18"
          fontWeight="700"
          fill="currentColor"
        >
          {"{ }"}
        </text>
      </g>
      <g className="about-ill-float" style={{ animationDelay: "2.4s" }}>
        <circle
          cx="32"
          cy="206"
          r="22"
          fill="#22c55e"
          stroke="currentColor"
          strokeWidth="3"
        />
        <path
          d="m21 206 8 8 14-17"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Sparkles */}
      <g transform="translate(130 48)">
        <path
          className="about-ill-twinkle"
          d="M0-8v16M-8 0h16"
          stroke="#f59e0b"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(286 28)">
        <path
          className="about-ill-twinkle"
          style={{ animationDelay: "0.9s" }}
          d="M0-6v12M-6 0h12"
          stroke="#2d46c9"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(340 150)">
        <path
          className="about-ill-twinkle"
          style={{ animationDelay: "1.8s" }}
          d="M0-6v12M-6 0h12"
          stroke="#ef4444"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
