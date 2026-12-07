export function NotebookCard({ tape, className = "", children }: { tape?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={`notebook-card relative rounded-md border-2 border-ink bg-white p-4 shadow-[4px_4px_0_var(--color-ink)] sm:p-5 ${className}`}>
      {tape && <span className="tape" aria-hidden />}
      {children}
    </div>
  );
}
