"use client";

import Image from "next/image";
import { ArrowDownRight, MapPin } from "lucide-react";
import { contact, profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-accent/[0.07] blur-[100px]"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-16 md:px-8">
        <Reveal>
          <p className="mb-4 font-mono text-[11px] tracking-[0.25em] text-accent uppercase">
            {profile.tagline}
          </p>
          <h1 className="text-4xl leading-[1.05] font-semibold tracking-tight text-white md:text-6xl lg:text-[4.25rem]">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400 md:text-xl">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="btn-glow inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white"
            >
              Ver sistemas
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-zinc-300 transition-colors hover:border-accent/40 hover:text-white"
            >
              Hablar del brief
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              {profile.location}
            </span>
            <span>{profile.availability}</span>
            <span>{profile.degree}</span>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B]">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 font-mono text-[10px] text-zinc-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
              status · ops console
            </div>
            <div className="relative aspect-[4/5] sm:aspect-[5/6]">
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 380px"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 pt-16">
                <dl className="grid grid-cols-2 gap-3 font-mono text-[11px]">
                  <div>
                    <dt className="text-zinc-500">Focus</dt>
                    <dd className="mt-0.5 text-zinc-200">{profile.focus}</dd>
                  </div>
                  <div>
                    <dt className="text-zinc-500">Partner</dt>
                    <dd className="mt-0.5 text-zinc-200">{profile.company}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-zinc-500">Contacto</dt>
                    <dd className="mt-0.5 truncate text-accent">
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
