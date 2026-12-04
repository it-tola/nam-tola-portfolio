import Link from "next/link";
import { nav, profile } from "@/data/profile";

export function Header() {
  return (
    <header className="motion-header sticky top-0 z-20 border-b-2 border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <Link href="/" className="font-display text-2xl font-bold">{profile.name}</Link>
        <nav aria-label="Main" className="flex gap-4 overflow-x-auto text-sm font-semibold">
          {nav.map((n) => <Link key={n.href} href={n.href} className="whitespace-nowrap hover:text-brand">{n.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
