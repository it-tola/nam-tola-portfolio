import Image from "next/image";
import profileImg from "@/assets/proile.png";
import { profile } from "@/data/profile";
import { NotebookCard } from "@/components/ui/NotebookCard";

export function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 pb-8 pt-16 md:grid-cols-[1.3fr_1fr]">
      <div>
        <p className="font-display text-xl text-margin">Hi, I&apos;m {profile.name}</p>
        <h1 className="mt-2 text-5xl font-bold md:text-6xl"><span className="marker">{profile.role}</span></h1>
        <p className="mt-5 max-w-xl text-lg text-muted">{profile.tagline}</p>
        <div className="mt-7 flex flex-wrap gap-4">
          <a href="#projects" className="btn btn-brand">See my projects</a>
          <a href="#contact" className="btn">Send a message</a>
        </div>
      </div>
      <div className="space-y-6">
        <NotebookCard tape className="mx-auto max-w-[260px] -rotate-2 p-3">
          <div className="overflow-hidden rounded border-2 border-ink bg-paper">
            <Image
              src={profileImg}
              alt={`${profile.name} profile photo`}
              priority
              className="aspect-[3/4] w-full object-cover object-top"
            />
          </div>
          <p className="mt-2 text-center font-display text-lg font-bold">{profile.name}</p>
        </NotebookCard>
        <NotebookCard tape className="rotate-1">
          <h2 className="text-2xl font-bold">Quick notes</h2>
          <ul className="mt-2 list-disc pl-5 text-muted">{profile.facts.map((f) => <li key={f}>{f}</li>)}</ul>
        </NotebookCard>
      </div>
    </section>
  );
}
