import { skillCategories } from "@/lib/data";
import Reveal from "./Reveal";

export default function SkillsMatrix() {
  return (
    <section id="stack" className="border-b border-white/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            Stack real
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Herramientas que uso en producción
          </h2>
          <p className="mt-3 max-w-xl text-zinc-400">
            Solo lo que aparece en proyectos desplegados. Sin relleno.
          </p>
        </Reveal>

        <div className="mt-12 space-y-10">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.04}>
              <div className="grid gap-4 md:grid-cols-[200px_1fr] md:items-start">
                <h3 className="font-mono text-[11px] tracking-wide text-zinc-500 uppercase">
                  {cat.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-[12px] text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
