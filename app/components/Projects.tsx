"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Smooth slow reveal for Projects Header
      gsap.from(".projects-header", {
        opacity: 0,
        y: 45,
        duration: 1.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top 86%",
          once: true,
        },
      });

      // 2. Smooth one-by-one reveal for each Project Spotlight
      gsap.utils.toArray<HTMLElement>(".project-card-item").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 65,
          scale: 0.97,
          duration: 1.3,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-24 sm:px-10 md:px-16 md:py-32 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="projects-header flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              02 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-xl text-base text-[var(--text-secondary)]">
              Full-stack applications built from database architecture and APIs to clean, responsive user experiences.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            <span>0{portfolioData.projects.length} Major Projects</span>
          </div>
        </div>

        {/* One-by-One Project Spotlights */}
        <div className="mt-14 space-y-12 sm:space-y-16">
          {portfolioData.projects.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className="project-card-item surface-card group grid items-center gap-8 overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:border-[var(--accent-primary)]/70 hover:shadow-[0_14px_45px_var(--accent-glow)] sm:p-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Project Screenshot Preview */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] lg:col-span-7 ${
                    isReversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-xs font-semibold text-amber-300 backdrop-blur-md">
                      {indexLabel}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-xs text-zinc-100 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Deployment Status Badge */}
                  <div className="absolute top-4 right-4">
                    {project.liveUrl ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/65 px-3 py-1 font-mono text-[11px] text-emerald-300 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Live
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-md">
                        {project.deploymentNote ?? "Local Build"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Project Narrative & Details */}
                <div
                  className={`flex flex-col justify-center lg:col-span-5 ${
                    isReversed ? "lg:order-1" : ""
                  }`}
                >
                  {project.subtitle && (
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                      {project.subtitle}
                    </p>
                  )}

                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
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

                  {/* Actions */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-foreground)] shadow-[0_0_20px_var(--accent-glow)] transition-transform hover:scale-[1.03] sm:text-sm"
                        >
                          <span>Live Demo</span>
                          <FaExternalLinkAlt className="text-[11px]" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-[var(--text-muted)]">
                          {project.deploymentNote ?? "Local Build"}
                        </span>
                      )}
                    </div>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                      >
                        <FaGithub />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
