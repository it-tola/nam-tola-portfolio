export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded border border-brand/40 bg-brand-soft px-2 py-0.5 text-sm text-brand">{children}</span>;
}
