"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";
import { Cpu } from "lucide-react";

export default function SkillSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <Cpu {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3 className="text-lg font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
          Habilidades
        </h3>
      </div>
      <div className="mt-4 space-y-4">
        {skillCategories.map((cat) => (
          <div key={cat.name} className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]" style={{ fontFamily: "var(--font-jetbrains-mono)" }}>
              {cat.name}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.03 }}
                  className="rounded-lg border border-[var(--card-border)] bg-[var(--background)]/60 px-3 py-1.5 text-xs text-[var(--foreground)] transition-colors hover:border-[var(--accent)]/30 hover:bg-[var(--accent)]/10"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
