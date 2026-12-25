import { Bot, Cloud, Code2, Database } from "lucide-react";
import { services } from "@/lib/data";
import Reveal from "./Reveal";

const icons = {
  Database,
  Bot,
  Code2,
  Cloud,
} as const;

export default function ServicesBlock() {
  return (
    <section id="servicios" className="border-b border-white/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
              Qué entrego
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Sistemas que operan, no demos bonitas
            </h2>
            <p className="mt-3 text-zinc-400">
              Cuatro líneas de trabajo. Sin lista numerada de plantilla.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.icon as keyof typeof icons] ?? Database;
            return (
              <Reveal key={s.id} delay={i * 0.05}>
                <article className="group flex gap-4 rounded-lg border border-white/[0.06] bg-[#09090B] p-6 transition-colors hover:border-accent/35">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-black text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {s.description}
                    </p>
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
