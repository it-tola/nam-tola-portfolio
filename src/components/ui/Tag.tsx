const technologyMarks: Record<string, { mark: string; color: string }> = {
  "Figma": { mark: "F", color: "#f24e1e" },
  "UI/UX Design": { mark: "UI", color: "#805ad5" },
  "Fintech": { mark: "$", color: "#14866d" },
  "Vue.js": { mark: "V", color: "#42b883" },
  "Spring Boot": { mark: "S", color: "#6db33f" },
  "PostgreSQL": { mark: "P", color: "#4169e1" },
  "Redis": { mark: "R", color: "#dc382d" },
  "Apache Kafka": { mark: "K", color: "#231f20" },
  "Angular": { mark: "A", color: "#dd0031" },
  "HTML": { mark: "5", color: "#e34f26" },
  "Bootstrap": { mark: "B", color: "#7952b3" },
  "PHP": { mark: "P", color: "#777bb4" },
  "MySQL": { mark: "M", color: "#4479a1" },
  "Bakong KHQR": { mark: "K", color: "#c62828" },
};

export function TechnologyIcon({ name, className = "" }: { name: string; className?: string }) {
  const technology = technologyMarks[name];
  if (!technology) return null;
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-4 min-w-4 items-center justify-center rounded-sm px-0.5 text-[10px] font-bold leading-none text-white ${className}`}
      style={{ backgroundColor: technology.color }}
    >
      {technology.mark}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  const technologyName = typeof children === "string" ? children : undefined;

  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-brand/40 bg-brand-soft px-2 py-0.5 text-sm text-brand">
      {technologyName && <TechnologyIcon name={technologyName} />}
      {children}
    </span>
  );
}
