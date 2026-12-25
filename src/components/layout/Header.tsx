"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { nav, profile } from "@/data/profile";

// Section ids taken from nav hrefs such as "#about" or "/#about".
const sectionIds = nav
  .map((n) => n.href.split("#")[1])
  .filter((id): id is string => Boolean(id));

const themeIcons = {
  light: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ),
  dark: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  ),
  system: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </svg>
  ),
};

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark" || saved === "system")
      setTheme(saved);
  }, []);

  useEffect(() => {
    if (theme === "system")
      document.documentElement.removeAttribute("data-theme");
    else document.documentElement.dataset.theme = theme;
  }, [theme]);

  const changeTheme = (value: string) => {
    if (value !== "light" && value !== "dark" && value !== "system") return;
    window.localStorage.setItem("portfolio-theme", value);
    setTheme(value);
  };

  // Keep the header style in sync with scrolling; IntersectionObserver handles active links.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 80) setActive("");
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
      { rootMargin: "-40% 0px -55% 0px" },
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
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          aria-label={`${profile.name} home`}
          className="group flex items-center"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/namtola-logo.svg"
            alt="Nam Tola logo"
            priority
            width={74}
            height={40}
            className="h-10 w-18.5 object-contain transition-transform group-hover:-rotate-2"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="flex items-center gap-2">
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
          <details className="group relative">
            <summary
              aria-label={`Color theme: ${theme}`}
              title={`Color theme: ${theme}`}
              className="flex h-9 cursor-pointer list-none items-center gap-2 border-2 border-ink bg-paper px-2.5 text-xs font-semibold text-ink shadow-[3px_3px_0_var(--color-ink)] transition hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_var(--color-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden"
            >
              {themeIcons[theme as keyof typeof themeIcons]}
              <span className="hidden sm:inline">
                {theme === "system"
                  ? "System"
                  : theme === "dark"
                    ? "Dark"
                    : "Light"}
              </span>
            </summary>
            <div
              role="group"
              aria-label="Color theme"
              className="absolute right-0 top-full z-30 mt-2 min-w-36 border-2 border-ink bg-paper p-1.5 text-ink shadow-[4px_4px_0_var(--color-ink)]"
            >
              {(["system", "light", "dark"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={theme === option}
                  onClick={(event) => {
                    changeTheme(option);
                    const menu = event.currentTarget.closest("details");
                    if (menu) menu.open = false;
                  }}
                  className={`flex w-full items-center gap-2 px-2.5 py-2 text-left text-sm font-semibold capitalize transition hover:bg-ink/10 ${theme === option ? "bg-brand-soft text-brand" : "text-ink"}`}
                >
                  {themeIcons[option]}
                  {option}
                </button>
              ))}
            </div>
          </details>
        </div>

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
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-ink/10 bg-paper/95 md:hidden"
        >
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
                    {current && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-brand"
                      />
                    )}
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
