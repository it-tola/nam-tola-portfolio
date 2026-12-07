"use client";
import { useState, type ReactNode } from "react";
import { ContactForm } from "./ContactForm";

/* ---------- icons ---------- */
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const MailIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" {...stroke}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const PhoneIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" {...stroke}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const TelegramIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
    <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.56 8.25-1.87 8.8c-.14.62-.5.77-1.02.48l-2.8-2.06-1.35 1.3c-.15.15-.28.28-.57.28l.2-2.86 5.2-4.7c.23-.2-.05-.31-.35-.11l-6.43 4.05-2.77-.87c-.6-.19-.61-.6.13-.89l10.8-4.17c.5-.18.94.12.78.89Z" />
  </svg>
);

const GithubIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const CopyIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" {...stroke}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" {...stroke}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

/* ---------- data (move into @/data/profile if you prefer) ---------- */
type Item = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  copy?: string; // text to copy; omit for no Copy button
  external?: boolean;
};

const email: Item = {
  label: "Email",
  value: "namtola4444@gmail.com",
  href: "mailto:namtola4444@gmail.com",
  icon: <MailIcon />,
  copy: "namtola4444@gmail.com",
};
const telegram: Item = {
  label: "Telegram",
  value: "@tola_nam",
  href: "https://t.me/tola_nam",
  icon: <TelegramIcon />,
  copy: "@tola_nam",
  external: true,
};
const github: Item = {
  label: "GitHub",
  value: "github.com/it-tola",
  href: "https://github.com/it-tola",
  icon: <GithubIcon />,
  external: true,
};
const phone: Item = {
  label: "Phone",
  value: "887 991 349",
  href: "tel:887991349",
  icon: <PhoneIcon />,
  copy: "887991349",
};

const columns: Item[][] = [
  [email, github],
  [telegram, phone],
];

/* ---------- pieces ---------- */
function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: do nothing */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${label}`}
      className="inline-flex items-center gap-1.5 border border-neutral-500 bg-[#f9f6ee] px-2 py-1 text-xs font-semibold leading-none text-neutral-800 transition hover:border-neutral-900 hover:bg-white"
    >
      <CopyIcon />
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

function InfoCard({ item }: { item: Item }) {
  return (
    <div className="border-2 border-ink bg-[#f0ece3] px-4 py-3 shadow-[4px_4px_0_var(--color-ink)]">
      <div className="flex min-h-7 items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-neutral-600">{item.label}</span>
        {item.copy && <CopyButton text={item.copy} label={item.label} />}
      </div>

      <div className="mt-2 border-t border-dashed border-neutral-400 pt-3">
        <a
          href={item.href}
          title={item.value}
          {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-red-600"
        >
          {item.icon}
          <span className="min-w-0 flex-1 truncate">{item.value}</span>
          {item.external && <ArrowIcon />}
        </a>
      </div>
    </div>
  );
}

/* ---------- section ---------- */
export function Contact() {
  return (
    <section id="contact" className="px-4 py-10 font-display text-neutral-800 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest text-margin">05</span>
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">Say hi</h2>
          </div>
          <p className="font-display text-base text-muted sm:text-lg">// Phnom Penh · UTC+7</p>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
          <div className="grid min-w-0 grid-cols-1 items-start gap-3 sm:grid-cols-2">
            {columns.map((col, i) => (
              <div key={i} className="flex flex-col gap-3">
                {col.map((item) => (
                  <InfoCard key={item.label} item={item} />
                ))}
              </div>
            ))}
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
