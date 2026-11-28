export function NotebookCard({ tape, className = "", children }: { tape?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={`relative rounded-md border-2 border-ink bg-white p-5 shadow-[4px_4px_0_var(--color-ink)] ${className}`}>
      {tape && <span className="tape" aria-hidden />}
      {children}
    </div>
  );
}
