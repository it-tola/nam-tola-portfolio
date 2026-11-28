import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-dashed border-ink bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} {profile.name}. Written by hand, built with Next.js.</p>
        <div className="flex gap-4">
          {profile.socials.map((s) => <a key={s.label} href={s.href} className="font-semibold text-ink hover:text-brand">{s.label}</a>)}
        </div>
      </div>
    </footer>
  );
}
