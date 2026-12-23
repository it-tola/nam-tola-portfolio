import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-10 border-t-2 border-dashed border-ink bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-sm text-muted">
        <p>&copy; {new Date().getFullYear()} {profile.name}.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {profile.socials.map((s) => <a key={s.label} href={s.href} className="min-h-11 inline-flex items-center font-semibold text-ink hover:text-brand">{s.label}</a>)}
          <Link href="/sitemap" className="min-h-11 inline-flex items-center font-semibold text-ink hover:text-brand">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
