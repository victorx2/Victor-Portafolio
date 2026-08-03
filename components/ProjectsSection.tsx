"use client";

import Link from "next/link";
import { ChevronRight, ExternalLink, FolderGit2, Github } from "lucide-react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { iconProps, sectionCardClassName, viewportOnce } from "@/lib/ui";

type ProjectItem = (typeof projects)[number];

function getDemoUrl(proj: ProjectItem) {
  return "demoUrl" in proj && typeof proj.demoUrl === "string" ? proj.demoUrl : undefined;
}

function getRepoUrl(proj: ProjectItem) {
  return "repoUrl" in proj && typeof proj.repoUrl === "string" ? proj.repoUrl : undefined;
}

export default function ProjectsSection() {
  return (
    <motion.section
      id="proyectos"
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
        {projects.map((proj) => {
          const demoUrl = getDemoUrl(proj);
          const repoUrl = getRepoUrl(proj);
          return (
            <li
              key={proj.slug}
              className="flex gap-3 rounded-lg border border-[var(--border)] bg-[var(--background)]/50 p-3 transition-colors hover:border-[var(--accent)]/25"
            >
              <FolderGit2 {...iconProps} className="h-5 w-5 shrink-0 text-[var(--accent)]" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-2">
                  <Link
                    href={`/proyectos/${proj.slug}`}
                    className="font-medium text-[var(--foreground)] text-sm transition-colors hover:text-[var(--accent)]"
                  >
                    {proj.name}
                  </Link>
                  <span className="text-[10px] text-[var(--muted)]">{proj.period}</span>
                </div>
                <p className="mt-1 text-xs text-[var(--muted)] leading-snug">{proj.summary}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {demoUrl ? (
                    <a
                      href={demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                    >
                      <ExternalLink {...iconProps} className="h-3 w-3" />
                      Demo
                    </a>
                  ) : null}
                  {repoUrl ? (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2 py-0.5 text-[10px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                    >
                      <Github {...iconProps} className="h-3 w-3" />
                      Código
                    </a>
                  ) : null}
                  <Link
                    href={`/proyectos/${proj.slug}`}
                    className="inline-flex items-center gap-0.5 text-[10px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    Ver detalle
                    <ChevronRight {...iconProps} className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}
