"use client";

import { useEffect, useRef } from "react";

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
    <section ref={sectionRef} id={id} className="scroll-mt-20 py-14">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-8 text-4xl font-bold"><span className="marker">{title}</span></h2>
        {children}
      </div>
    </section>
  );
}
