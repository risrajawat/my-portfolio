import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { Project } from "@/lib/data";

// Shows public/projects/<slug>.png when present, otherwise the project's real pipeline.
export default function Shot({ p, priority }: { p: Project; priority?: boolean }) {
  const file = `/projects/${p.slug}.png`;
  if (fs.existsSync(path.join(process.cwd(), "public", file)))
    return <Image src={file} alt={`${p.name} application screenshot`} width={1440} height={900} priority={priority} sizes="(min-width:1024px) 700px, 100vw" className="shot h-auto w-full rounded-lg border border-line" />;
  return (
    <ol aria-label={`How ${p.name} works`} className="shot flex min-h-72 flex-col justify-center gap-3 rounded-lg border border-line bg-bg p-6 font-mono text-sm sm:p-10">
      {p.flow.map((s, i) => <li key={s} style={{ marginLeft: `${i * 7}%` }} className="border-l-2 border-lime pl-3">{s}</li>)}
    </ol>
  );
}
