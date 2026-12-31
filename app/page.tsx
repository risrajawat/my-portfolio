import Link from "next/link";
import Hero from "@/components/Hero";
import Shot from "@/components/Shot";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { projects, site } from "@/lib/data";

const skills = {
  Languages: ["C++","JavaScript","TypeScript","Python"],
  Frontend: ["React.js","Next.js","Tailwind CSS"],
  Backend: ["Node.js","Express.js","REST APIs","Next.js API Routes"],
  Databases: ["SQLite","Turso/libSQL","Pinecone"],
  "Generative AI": ["LLM Integration","RAG","Embeddings","Vector Search","AI Agents","Tool Calling"],
  "Developer Tools": ["Git","GitHub","GitHub Actions","Vercel","FFmpeg"],
};
const achievements = [
  ["Semifinalist","ET GenAI Hackathon 2026"],
  ["Participant","Adobe India Hackathon"],
  ["Participant","Bharatiya Antariksh Hackathon 2026"],
  ["250+ solved","Coding problems on LeetCode"],
  ["Certification","React Frontend Developer, HackerRank"],
];

export default function Home() {
  return (
    <>
      <Hero />
      <section id="about" className="wrap py-24">
        <Reveal from="left"><h2 className="h2">About me</h2></Reveal>
          <div className="grid gap-8 text-lg text-muted lg:grid-cols-2">
            <Reveal from="left" delay={0.1}><p className="font-display text-2xl text-ink sm:text-3xl">I’m Rishabh, a Computer Science undergraduate at Newton School of Technology, Rishihood University, and I like turning ideas into products people can use.</p></Reveal>
            <Reveal from="right" delay={0.2} className="space-y-4">
              <p>I build full-stack applications, from interfaces to APIs and databases, and explore how Generative AI can make them more useful. That has meant a voice interview platform and a code review agent published as a VS Code extension.</p>
              <p>Right now I’m strengthening my software engineering fundamentals and digging into AI agents, tool calling and backend architecture.</p>
            </Reveal>
          </div>
      </section>

      <section id="projects" className="wrap py-24">
        <Reveal from="left"><h2 className="h2">Selected projects</h2></Reveal>
        <div className="space-y-10">
          {projects.map((p, i) => (
            <Reveal key={p.slug} from={i % 2 ? "right" : "left"}>
              <article className="group grid gap-8 rounded-2xl border border-line bg-card p-5 sm:p-8 lg:grid-cols-[1.3fr_1fr]">
                <Shot p={p} />
                <div className="flex flex-col items-start gap-4">
                  <p className="text-sm text-muted"><span className="text-lime">0{i + 1}</span> {p.category}</p>
                  <h3 className="font-display text-4xl font-bold">{p.name}</h3>
                  <p className="text-muted">{p.summary}</p>
                  <ul className="list-disc pl-5 text-sm marker:text-lime">{[...p.results, ...p.features.slice(0, 3)].map(f => <li key={f}>{f}</li>)}</ul>
                  <ul aria-label="Technologies" className="flex flex-wrap gap-2 text-xs text-muted">{p.stack.map(s => <li key={s} className="rounded border border-line px-2 py-1">{s}</li>)}</ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-3">
                    <Link className="btn btn-solid" href={`/projects/${p.slug}`}>Case study</Link>
                    <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>
                    <a className="btn" href={p.live} target="_blank" rel="noreferrer">{p.liveLabel}</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills" className="wrap py-24">
        <Reveal from="left"><h2 className="h2">Technical skills</h2></Reveal>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(skills).map(([group, list], i) => (
            <div key={group} className="bg-card p-6">
              <Reveal delay={(i % 3) * 0.15}>
              <h3 className="mb-4 font-display text-xl text-lime">{group}</h3>
              <ul className="space-y-1 text-muted">{list.map(s => <li key={s}>{s}</li>)}</ul>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section id="achievements" className="wrap py-24">
        <Reveal from="left"><h2 className="h2">Achievements</h2></Reveal>
        <ul>{achievements.map(([kind, what], i) => (
          <li key={what} className="border-t border-line py-5">
            <Reveal from="right" delay={i * 0.08} className="grid gap-1 sm:grid-cols-[14rem_1fr]">
            <span className="text-lime">{kind}</span><span className="font-display text-xl sm:text-2xl">{what}</span>
            </Reveal>
          </li>))}
        </ul>
        <Reveal from="left"><h2 className="h2 mt-24">Education</h2></Reveal>
        <Reveal from="left" delay={0.15} className="border-l-2 border-lime pl-6">
          <p className="text-muted">2025–2029</p>
          <h3 className="font-display text-2xl">Newton School of Technology, Rishihood University</h3>
          <p className="text-muted">B.Tech in Computer Science and Engineering (AI &amp; ML)</p>
        </Reveal>
      </section>

      <section id="contact" className="wrap grid gap-12 py-24 lg:grid-cols-2">
        <Reveal from="left">
          <h2 className="h2">HAVE AN IDEA? LET’S BUILD SOMETHING GREAT.</h2>
          <p className="mb-6 text-muted">I’m always interested in connecting with developers, exploring new opportunities, and working on interesting products.</p>
          <a className="link break-all" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="mt-6 flex gap-3">
            <a className="btn" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </Reveal>
        <Reveal from="right"><ContactForm /></Reveal>
      </section>
    </>
  );
}
