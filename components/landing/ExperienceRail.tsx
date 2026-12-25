"use client";

import { useState } from "react";
import { experiences } from "@/lib/data";
import Reveal from "./Reveal";

const visible = experiences.slice(0, 6);

export default function ExperienceRail() {
  const [active, setActive] = useState(0);
  const current = visible[active];

  return (
    <section className="border-b border-white/[0.06] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            Trayectoria
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Experiencia reciente
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr]">
          <Reveal>
            <ol className="relative space-y-1 border-l border-white/[0.08]">
              {visible.map((exp, i) => (
                <li key={`${exp.company}-${exp.period}`}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className={`relative -ml-px block w-full border-l-2 py-3 pl-5 text-left transition-colors ${
                      i === active
                        ? "border-accent text-white"
                        : "border-transparent text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    <span className="block text-sm font-medium">{exp.company}</span>
                    <span className="mt-0.5 block font-mono text-[10px] text-zinc-600">
                      {exp.period}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.08} key={current.company + current.period}>
            <div className="rounded-lg border border-white/[0.06] bg-[#09090B] p-6 md:p-8">
              <p className="font-mono text-[11px] text-accent">{current.role}</p>
              <h3 className="mt-2 text-2xl font-medium text-white">
                {current.company}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">{current.location}</p>
              <ul className="mt-6 space-y-3">
                {current.points.map((point) => (
                  <li
                    key={point.slice(0, 40)}
                    className="border-l border-white/[0.08] pl-4 text-sm leading-relaxed text-zinc-400"
                  >
                    {point.replace(/^(Qué hice|Retos y Soluciones|Stack):\s*/i, "")}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-4">
                {current.demoUrl && (
                  <a
                    href={current.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-accent hover:underline"
                  >
                    Abrir demo
                  </a>
                )}
                {current.repoUrl && (
                  <a
                    href={current.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] text-zinc-500 hover:text-white"
                  >
                    Repositorio
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
