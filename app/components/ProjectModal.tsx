"use client";

import Image from "next/image";
import { useEffect } from "react";
import { FaExternalLinkAlt, FaGithub, FaTimes } from "react-icons/fa";
import type { ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
        >
          <FaTimes />
        </button>

        <div className="relative mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[var(--accent-glow)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-primary)]">
            {project.category}
          </span>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {project.year}
          </span>
        </div>

        <h3
          id="project-modal-title"
          className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
        >
          {project.title}
        </h3>

        <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              Challenge
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.problem}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              Solution
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Key Highlights
          </p>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-foreground)] transition-all hover:brightness-110"
              >
                <span>Live Demo</span>
                <FaExternalLinkAlt className="text-xs" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <FaGithub />
                <span>Source Code</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
