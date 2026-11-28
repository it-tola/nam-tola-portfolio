"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "ok" | "error";
const field = "mt-1 w-full rounded border-2 border-ink bg-white px-3 py-2";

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

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block font-semibold">Name<input name="name" required className={field} /></label>
      <label className="block font-semibold">Email<input name="email" type="email" required className={field} /></label>
      <label className="block font-semibold">Message<textarea name="message" required rows={4} className={field} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button disabled={status === "sending"} className="btn btn-brand disabled:opacity-60">
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className="min-h-6 font-semibold">
        {status === "ok" && "Message sent. Thank you!"}
        {status === "error" && <span className="text-margin">{error}</span>}
      </p>
    </form>
  );
}
