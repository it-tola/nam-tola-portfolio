"use client";
import { useState } from "react";

const topics = ["Project idea", "Freelance", "Say hi"] as const;
type Topic = (typeof topics)[number];
type Status = "idle" | "sending" | "ok" | "error";

const labelClass = "block text-xs font-semibold uppercase tracking-widest text-neutral-700";
const fieldClass =
  "mt-2 w-full border-0 border-b border-dashed border-neutral-800 bg-transparent px-0 py-1.5 " +
  "text-base text-neutral-900 placeholder:text-neutral-500 transition " +
  "focus:border-solid focus:border-red-600 focus:bg-white/40 focus:outline-none " +
  "disabled:cursor-not-allowed disabled:opacity-60";

export function ContactForm() {
  const [topic, setTopic] = useState<Topic>("Project idea");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || "").trim() || "Anonymous",
          email: data.get("reply_to"),
          message: `[${topic}] ${data.get("message")}`,
          website: data.get("website"), // honeypot
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Could not send your note.");
      form.reset();
      setStatus("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Quick note"
      className="relative border-2 border-ink bg-[#f0ece3] px-4 pb-5 pt-7 shadow-[4px_4px_0_var(--color-ink)] sm:px-6 sm:pb-6 md:rotate-[1deg]"
    >
      {/* Tape */}
      <span
        aria-hidden="true"
        className="absolute -top-3.5 left-[14%] h-7 w-28 -rotate-1 opacity-90"
        style={{
          backgroundColor: "#e9dca8",
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 3px, transparent 3px 6px)",
        }}
      />

      <div className="flex items-baseline justify-between gap-3">
        <p className="-rotate-3 font-display text-2xl font-semibold text-red-600">quick note</p>
        <p className="text-sm font-semibold text-neutral-600">@tola_nam</p>
      </div>

      {/* Topic */}
      <div role="group" aria-label="Topic" className="mt-3 flex flex-wrap gap-2">
        {topics.map((t) => {
          const active = t === topic;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={active}
              onClick={() => setTopic(t)}
              className={
                "border px-3 py-1.5 text-sm font-semibold leading-none transition " +
                (active
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-500 bg-[#f9f6ee] text-neutral-800 hover:border-neutral-900 hover:bg-white")
              }
            >
              {t}
            </button>
          );
        })}
      </div>

      <fieldset disabled={sending} className="mt-5 space-y-5">
        <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Name</span>
            <input name="name" autoComplete="name" placeholder="Your name" className={fieldClass} />
          </label>

          <label className="block">
            <span className={labelClass}>Reply to *</span>
            <input
              name="reply_to"
              required
              autoComplete="email"
              placeholder="@handle or email"
              className={fieldClass}
            />
          </label>
        </div>

        <label className="block">
          <span className={labelClass}>Message *</span>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Write your note..."
            className={`${fieldClass} resize-none leading-relaxed`}
          />
        </label>
      </fieldset>

      {/* Honeypot: real visitors never see or fill this */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center gap-2 bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-px hover:shadow-[3px_3px_0_0_#dc2626] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {sending ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 animate-spin" fill="none" stroke="currentColor" strokeWidth="3">
              <circle cx="12" cy="12" r="9" strokeOpacity=".25" />
              <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m22 2-7 20-4-9-9-4z" />
              <path d="M22 2 11 13" />
            </svg>
          )}
          {sending ? "Sending..." : "Send"}
        </button>

        <p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold">
          {status === "ok" && <span className="text-emerald-700">Note sent. Thank you!</span>}
          {status === "error" && <span className="text-red-600">{error}</span>}
        </p>
      </div>
    </form>
  );
}
