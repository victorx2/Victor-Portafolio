"use client";

import { CheckCircle2, XCircle, Signal } from "lucide-react";
import { motion } from "framer-motion";
import { availability, contact } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";

export default function AvailabilitySection() {
  return (
    <motion.section
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <Signal {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3
          className="text-lg font-semibold text-[var(--foreground)]"
          style={{ fontFamily: "var(--font-plus-jakarta)" }}
        >
          Disponibilidad
        </h3>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          {availability.status}
        </span>
        <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-3 py-1 text-xs text-[var(--foreground)]">
          {availability.format}
        </span>
        <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-3 py-1 text-xs text-[var(--foreground)]">
          {availability.model}
        </span>
        <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/8 px-3 py-1 text-xs text-[var(--foreground)]">
          {availability.response}
        </span>
      </div>

      <p className="mt-4 text-sm font-medium text-[var(--foreground)]">{availability.headline}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">{availability.cta}</p>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Trabajo con
          </p>
          <ul className="space-y-1.5">
            {availability.workWith.map((item) => (
              <li key={item} className="flex gap-2 text-xs leading-snug text-[var(--foreground)]/90">
                <CheckCircle2 {...iconProps} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
            No trabajo con
          </p>
          <ul className="space-y-1.5">
            {availability.workWithout.map((item) => (
              <li key={item} className="flex gap-2 text-xs leading-snug text-[var(--muted)]">
                <XCircle {...iconProps} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400/80" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
        <a
          href={`mailto:${contact.email}`}
          className="btn-glow inline-flex items-center rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-white"
        >
          Mail
        </a>
        <a
          href={contact.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
        >
          WhatsApp
        </a>
      </div>
    </motion.section>
  );
}
