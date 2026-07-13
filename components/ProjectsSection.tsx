"use client";

import { FolderGit2 } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";

export default function ProjectsSection() {
  return (
    <motion.section
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.4 }}
      className={sectionCardClassName}
    >
      <div className="flex items-center gap-2">
        <FolderGit2 {...iconProps} className="h-5 w-5 text-[var(--accent)]" />
        <h3 className="text-lg font-semibold text-[var(--foreground)]" style={{ fontFamily: "var(--font-plus-jakarta)" }}>
          Proyectos
        </h3>
      </div>
      <ul className="mt-4 space-y-3">
        {projects.map((proj) => (
          <li
            key={proj.name}
            className="flex gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)]/50 p-3 transition-colors hover:border-[var(--accent)]/25"
          >
            <FolderGit2 {...iconProps} className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <p className="font-medium text-[var(--foreground)] text-sm">
                  {proj.name}
                </p>
                {"period" in proj && proj.period ? (
                  <span className="text-[10px] text-[var(--muted)]">{proj.period}</span>
                ) : null}
              </div>
              <p className="text-xs text-[var(--muted)]">{proj.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
