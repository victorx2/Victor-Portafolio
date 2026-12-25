import { metrics } from "@/lib/data";
import Reveal from "./Reveal";

const picks = metrics.filter((_, i) => [0, 2, 4, 6].includes(i));

export default function MetricsRail() {
  return (
    <section
      id="trabajo"
      className="border-b border-white/[0.06] bg-[#050505] py-10 md:py-12"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            {picks.map((m) => (
              <div key={m.label} className="border-l border-accent/30 pl-4">
                <p className="font-mono text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  {m.value}
                </p>
                <p className="mt-1 text-sm text-zinc-300">{m.label}</p>
                <p className="mt-0.5 font-mono text-[10px] text-zinc-600">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
