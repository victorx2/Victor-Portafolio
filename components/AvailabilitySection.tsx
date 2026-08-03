"use client";

import { Mail, Phone, Signal } from "lucide-react";
import { motion } from "framer-motion";
import { availability, contact } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";

export default function AvailabilitySection() {
  return (
    <motion.section
      id="contacto"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Signal {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
          <h3
            className="text-lg font-semibold text-[var(--foreground)]"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            Contacto
          </h3>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          {availability.status}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]/90">
        {availability.intro}
      </p>

      <ul className="mt-4 space-y-2">
        {availability.facts.map((fact) => (
          <li key={fact} className="flex gap-2 text-sm leading-snug text-[var(--muted)]">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
            {fact}
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm text-[var(--foreground)]/80">{availability.askFor}</p>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
        <a
          href={`mailto:${contact.email}`}
          className="btn-glow inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white"
        >
          <Mail {...iconProps} className="h-3.5 w-3.5" />
          Escribir por email
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
        >
          <Phone {...iconProps} className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      </div>
    </motion.section>
  );
}
