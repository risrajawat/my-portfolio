import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Shot from "@/components/Shot";
import { projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return projects.find(p => p.slug === slug); };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const p = await find(params);
  if (!p) notFound();
  const sections: [string, string | string[]][] = [["Overview", p.summary], ["Problem", p.problem], ["Solution", p.solution], ["Technical architecture", p.architecture], ["Main features", p.features], ["Technologies", p.stack], ["Engineering challenges", p.challenges], ["Implementation decisions", p.decisions], ["Results", p.results]];
  return (
    <article className="wrap py-16">
      <Link href="/#projects" className="link text-sm">Back to projects</Link>
      <Reveal from="left"><h1 className="mt-8 font-display text-5xl font-bold tracking-tight sm:text-8xl">{p.name}</h1>
      <p className="mb-8 mt-3 text-xl text-muted">{p.category}</p></Reveal>
      <div className="mb-8 flex flex-wrap gap-3">
        <a className="btn btn-solid" href={p.live} target="_blank" rel="noreferrer">{p.liveLabel}</a>
        <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <Reveal from="right"><Shot p={p} priority /></Reveal>
      {sections.map(([title, body], i) => (
        <Reveal key={title} from={i % 2 ? "right" : "left"}>
        <section className="mt-12 grid gap-4 border-t border-line pt-8 md:grid-cols-[18rem_1fr]">
          <h2 className="font-display text-2xl">{title}</h2>
          {Array.isArray(body) ? <ul className="list-disc space-y-2 pl-5 text-muted marker:text-lime">{body.map(b => <li key={b}>{b}</li>)}</ul> : <p className="max-w-2xl text-muted">{body}</p>}
        </section>
        </Reveal>
      ))}
    </article>
  );
}
