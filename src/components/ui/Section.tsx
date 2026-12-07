"use client";

import { useEffect, useRef } from "react";

const sectionMeta: Record<string, { number: string; note: string }> = {
  about: { number: "01", note: "// a little about me" },
  projects: { number: "02", note: "// things I have built" },
  journey: { number: "03", note: "// where I have been" },
  certificates: { number: "05", note: "// proof of practice" },
};

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    section.classList.add("motion-section-pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("motion-section-visible");
          section.classList.remove("motion-section-pending");
          observer.unobserve(section);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={id} className="scroll-mt-20 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-5 gap-y-2 sm:mb-8">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="font-mono text-xs font-semibold tracking-widest text-margin">{sectionMeta[id]?.number ?? ""}</span>
            <h2 className="min-w-0 text-4xl font-bold leading-tight sm:text-5xl"><span className="marker">{title}</span></h2>
          </div>
          <p className="font-display text-base text-muted sm:text-lg">{sectionMeta[id]?.note}</p>
        </div>
        {children}
        <div aria-hidden="true" className="mt-10 border-t border-dashed border-ink/30 sm:mt-14" />
      </div>
    </section>
  );
}
