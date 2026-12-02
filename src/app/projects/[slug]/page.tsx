import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/profile";
import { NotebookCard } from "@/components/ui/NotebookCard";
import { Tag } from "@/components/ui/Tag";

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const url = `/projects/${project.slug}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.title,
      description: project.summary,
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="mx-auto max-w-3xl px-6 py-14">
      <Link href="/#projects" className="font-semibold text-brand underline underline-offset-4">Back to projects</Link>
      <h1 className="mt-4 text-5xl font-bold"><span className="marker">{p.title}</span></h1>
      <p className="mt-2 font-display text-xl text-margin">{p.role}, {p.year}</p>
      <p className="mt-6 text-lg">{p.description}</p>
      <NotebookCard tape className="mt-8">
        <h2 className="text-2xl font-bold">Highlights</h2>
        <ul className="mt-2 list-disc pl-5">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      </NotebookCard>
      <div className="mt-8 flex gap-4">
        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-brand">Live demo</a>}
        {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn">Source code</a>}
      </div>
    </article>
  );
}
