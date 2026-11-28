export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-8 text-4xl font-bold"><span className="marker">{title}</span></h2>
        {children}
      </div>
    </section>
  );
}
