"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { nav, profile } from "@/data/profile";

// Section ids taken from nav hrefs such as "#about" or "/#about".
const sectionIds = nav
  .map((n) => n.href.split("#")[1])
  .filter((id): id is string => Boolean(id));

const initials = profile.name
  .split(" ")
  .filter(Boolean)
  .map((w) => w[0])
  .slice(0, 2)
  .join("")
  .toUpperCase();

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Shadow / border once the page is scrolled, and clear the active link at the very top.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 80) setActive("");
      else if (window.innerHeight + y >= document.documentElement.scrollHeight - 4 && sectionIds.length) {
        setActive(sectionIds[sectionIds.length - 1]);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    const id = href.split("#")[1];
    return Boolean(id) && id === active;
  };

  return (
    <header
      className={`motion-header sticky top-0 z-20 border-b backdrop-blur transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "border-ink/15 bg-paper/95 shadow-sm"
          : "border-transparent bg-paper/70"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-sm font-bold text-white transition-transform group-hover:-rotate-6"
          >
            {initials}
          </span>
          <span className="font-display text-2xl font-bold leading-none">{profile.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => {
            const current = isActive(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={current ? "location" : undefined}
                className={`relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  current ? "text-brand" : "text-ink"
                }`}
              >
                {n.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-1 h-0.5 origin-left rounded-full bg-brand transition-transform duration-300 ${
                    current ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink transition-colors hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 bg-paper/95 md:hidden">
          <ul className="mx-auto flex max-w-5xl flex-col px-4 py-2">
            {nav.map((n) => {
              const current = isActive(n.href);
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "location" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-semibold transition-colors hover:bg-ink/5 ${
                      current ? "text-brand" : "text-ink"
                    }`}
                  >
                    {n.label}
                    {current && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brand" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}