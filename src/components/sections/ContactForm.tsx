"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      form.reset();
      setStatus("ok");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const line = "mt-1 w-full border-0 border-b-2 border-dashed border-ink/35 bg-transparent px-1 py-2 text-base outline-none focus:border-brand focus:ring-0";

  return (
    <form onSubmit={onSubmit} className="notebook-form space-y-5" aria-label="Contact form">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xl font-bold" style={{ fontFamily: "var(--font-caveat)" }}>A note for Nam</p>
        <span className="rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-bold text-brand">NEW MESSAGE</span>
      </div>

      <label className="block">
        <span className="text-lg font-bold" style={{ fontFamily: "var(--font-caveat)" }}>Name</span>
        <input name="name" required placeholder="Who is writing?" className={line} />
      </label>

      <label className="block">
        <span className="text-lg font-bold" style={{ fontFamily: "var(--font-caveat)" }}>Email</span>
        <input name="email" type="email" required placeholder="your@email.com" className={line} />
      </label>

      <label className="block">
        <span className="text-lg font-bold" style={{ fontFamily: "var(--font-caveat)" }}>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Write your message here..."
          className={`${line} resize-y notebook-lines py-2 leading-8`}
        />
      </label>

      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <button disabled={status === "sending"} className="btn btn-brand disabled:cursor-not-allowed disabled:opacity-60">
        {status === "sending" ? "Writing..." : "Fold & Send Note"}
      </button>

      <p role="status" className="min-h-6 font-bold" style={{ fontFamily: "var(--font-caveat)" }}>
        {status === "ok" && "✓ Your note has been sent!"}
        {status === "error" && <span className="text-margin">! {error}</span>}
      </p>
    </form>
  );
}
