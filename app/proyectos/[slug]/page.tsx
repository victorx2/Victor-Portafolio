import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink, FolderGit2, Github } from "lucide-react";
import Navbar from "@/components/Navbar";
import { getProjectBySlug, getProjectSlugs } from "@/lib/data";
import { iconProps, sectionCardClassName } from "@/lib/ui";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Proyecto no encontrado" };
  }
  return {
    title: `${project.name} · Víctor Carrillo`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const demoUrl =
    "demoUrl" in project && typeof project.demoUrl === "string" ? project.demoUrl : undefined;
  const repoUrl =
    "repoUrl" in project && typeof project.repoUrl === "string" ? project.repoUrl : undefined;

  return (
    <div className="min-h-screen bg-[var(--background)] bg-grid-pattern">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-8 pb-20">
        <div className="mb-6">
          <Link
            href="/#inicio"
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            <ArrowLeft {...iconProps} className="h-4 w-4" />
            Volver al portafolio
          </Link>
        </div>

        <article className={sectionCardClassName}>
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
              <FolderGit2 {...iconProps} className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h1
                className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl"
                style={{ fontFamily: "var(--font-plus-jakarta)" }}
              >
                {project.name}
              </h1>
              <p className="mt-1 text-xs text-[var(--muted)]">{project.period}</p>
              <p className="mt-3 text-sm text-[var(--foreground)]/80 leading-relaxed">
                {project.summary}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
            {project.points.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 text-sm text-[var(--foreground)]/90 leading-relaxed"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                {point}
              </li>
            ))}
          </ul>

          {(demoUrl || repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-5">
              {demoUrl ? (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-1.5 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
                >
                  <ExternalLink {...iconProps} className="h-3.5 w-3.5" />
                  Demo
                </a>
              ) : null}
              {repoUrl ? (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                >
                  <Github {...iconProps} className="h-3.5 w-3.5" />
                  Código
                </a>
              ) : null}
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
