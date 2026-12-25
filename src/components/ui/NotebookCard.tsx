export function NotebookCard({
  tape,
  className = "",
  children,
}: {
  tape?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`notebook-card relative rounded-md bg-white p-4 border border-slate-300 sm:p-5 ${className}`}
    >
      {tape && <span className="tape" aria-hidden />}
      {children}
    </div>
  );
}
