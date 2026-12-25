import { ExternalLink, Github } from "lucide-react";
import { getFeaturedProjects } from "@/lib/data";
import Reveal from "./Reveal";

export default function ProjectsBento() {
  const items = getFeaturedProjects();

  return (
    <section id="proyectos" className="border-b border-white/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
                Selección
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Proyectos en producción
              </h2>
            </div>
            <p className="max-w-sm text-sm text-zinc-500">
              Destacados. El resto queda fuera del home a propósito.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => {
            const wide = i === 0 || i === 3;
            return (
              <Reveal
                key={p.slug}
                delay={i * 0.04}
                className={wide ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <article className="flex h-full flex-col justify-between rounded-lg border border-white/[0.06] bg-[#09090B] p-6 transition-colors hover:border-accent/30">
                  <div>
                    <p className="font-mono text-[10px] tracking-wide text-zinc-600 uppercase">
                      {p.period}
                    </p>
                    <h3 className="mt-2 text-xl font-medium text-white">{p.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {p.summary}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
                      >
                        Demo
                        <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                      </a>
                    )}
                    {"repoUrl" in p && p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 hover:text-white"
                      >
                        Repo
                        <Github className="h-3 w-3" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
