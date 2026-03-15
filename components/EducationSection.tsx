"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { education } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";

export default function EducationSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <GraduationCap {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3 className="text-lg font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
          Educación
        </h3>
      </div>
      <ul className="mt-4 space-y-3">
        {education.map((edu) => (
          <li key={`${edu.institution}-${edu.degree}`} className="flex gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)]/50 p-3" suppressHydrationWarning>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]" suppressHydrationWarning>
              <GraduationCap {...iconProps} className="h-5 w-5" />
            </div>
            <div suppressHydrationWarning>
              <p className="font-semibold text-[var(--foreground)]">
                {edu.institution}
              </p>
              <p className="text-xs text-[var(--muted)]">
                {edu.degree}
                {edu.period ? ` · ${edu.period}` : ""}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
