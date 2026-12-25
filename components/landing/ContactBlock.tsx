"use client";

import { FormEvent, useState } from "react";
import { availability, contact } from "@/lib/data";
import Reveal from "./Reveal";

export default function ContactBlock() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const email = String(fd.get("email") || "");
    const message = String(fd.get("message") || "");
    const body = encodeURIComponent(
      `Hola Víctor,\n\n${message}\n\n— ${name} (${email})`,
    );
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent("Brief · portafolio")}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contacto" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
            Contacto
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {availability.status}
          </h2>
          <p className="mt-4 text-zinc-400">{availability.intro}</p>
          <ul className="mt-8 space-y-3">
            {availability.facts.map((f) => (
              <li
                key={f}
                className="border-l border-accent/40 pl-4 font-mono text-[12px] text-zinc-400"
              >
                {f}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-zinc-500">{availability.askFor}</p>
          <div className="mt-8 flex flex-wrap gap-4 font-mono text-[12px]">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="text-zinc-400 hover:text-white">
              Email
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white"
            >
              GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="rounded-lg border border-white/[0.06] bg-[#09090B] p-6 md:p-8"
          >
            <label className="block text-sm text-zinc-400">
              Nombre
              <input
                name="name"
                required
                className="mt-1.5 w-full rounded-md border border-white/10 bg-black px-3 py-2.5 text-white outline-none focus:border-accent/50"
              />
            </label>
            <label className="mt-4 block text-sm text-zinc-400">
              Email
              <input
                name="email"
                type="email"
                required
                className="mt-1.5 w-full rounded-md border border-white/10 bg-black px-3 py-2.5 text-white outline-none focus:border-accent/50"
              />
            </label>
            <label className="mt-4 block text-sm text-zinc-400">
              Mensaje
              <textarea
                name="message"
                required
                rows={5}
                className="mt-1.5 w-full resize-none rounded-md border border-white/10 bg-black px-3 py-2.5 text-white outline-none focus:border-accent/50"
              />
            </label>
            <button
              type="submit"
              className="btn-glow mt-6 w-full rounded-md bg-accent py-2.5 text-sm font-medium text-white"
            >
              {sent ? "Abriendo correo…" : "Enviar brief"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
