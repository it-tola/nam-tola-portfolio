"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

const label = "block text-sm font-semibold text-ink";
const field =
  "mt-1.5 w-full rounded-lg border border-ink/20 bg-white px-3.5 py-2.5 text-base text-ink " +
  "placeholder:text-muted/70 transition focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not send your message.");
      form.reset();
      setStatus("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="notebook-form space-y-5" aria-label="Contact form">
      <div>
        <h3 className="text-xl font-bold">Send me a message</h3>
        <p className="mt-1 text-sm text-muted">Share a few details and I&apos;ll reply by email.</p>
      </div>

      <fieldset disabled={sending} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className={label}>Name</span>
            <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
          </label>

          <label className="block">
            <span className={label}>Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={field}
            />
          </label>
        </div>

        <label className="block">
          <span className={label}>Message</span>
          <textarea
            name="message"
            required
            rows={5}
            placeholder="How can I help?"
            className={`${field} resize-y leading-relaxed`}
          />
        </label>
      </fieldset>

      {/* Honeypot: real visitors never see or fill this */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-brand !inline-flex !w-full !items-center !justify-center !gap-2 disabled:cursor-not-allowed disabled:opacity-60 sm:!w-auto"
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
          {sending ? "Sending..." : "Send message"}
        </button>

        <p role="status" aria-live="polite" className="min-h-6 text-sm font-medium">
          {status === "ok" && (
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
              Message sent. Thank you!
            </span>
          )}
          {status === "error" && <span className="text-margin">{error}</span>}
        </p>
      </div>
    </form>
  );
}