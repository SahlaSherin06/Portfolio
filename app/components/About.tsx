"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaHtml5,
  FaJs,
  FaLaptopCode,
  FaNodeJs,
  FaReact,
  FaServer,
  FaTools,
} from "react-icons/fa";
import {
  SiExpress,
  SiGreensock,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNpm,
  SiPostman,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { portfolioData, type SkillCategory } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

interface CategoryConfig {
  category: SkillCategory;
  title: string;
  icon: React.ReactNode;
  iconColor: string;
  badgeBg: string;
}

const CATEGORIES: CategoryConfig[] = [
  {
    category: "Frontend",
    title: "Frontend",
    icon: <FaLaptopCode />,
    iconColor: "text-sky-400",
    badgeBg: "bg-sky-500/10 border-sky-500/20",
  },
  {
    category: "Backend",
    title: "Backend",
    icon: <FaServer />,
    iconColor: "text-emerald-400",
    badgeBg: "bg-emerald-500/10 border-emerald-500/20",
  },
  {
    category: "Database",
    title: "Database",
    icon: <FaDatabase />,
    iconColor: "text-purple-400",
    badgeBg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    category: "Tools & DevOps",
    title: "DevOps & Tools",
    icon: <FaTools />,
    iconColor: "text-amber-400",
    badgeBg: "bg-amber-500/10 border-amber-500/20",
  },
];

const SKILL_DETAILS: Record<string, { icon: React.ReactNode; color: string }> = {
  react: { icon: <FaReact />, color: "#61DAFB" },
  next: { icon: <SiNextdotjs />, color: "#FFFFFF" },
  ts: { icon: <SiTypescript />, color: "#3178C6" },
  js: { icon: <FaJs />, color: "#F7DF1E" },
  tailwind: { icon: <SiTailwindcss />, color: "#38BDF8" },
  html: { icon: <FaHtml5 />, color: "#E34F26" },
  css: { icon: <FaCss3Alt />, color: "#1572B6" },

  node: { icon: <FaNodeJs />, color: "#5FA04E" },
  express: { icon: <SiExpress />, color: "#E2E8F0" },
  rest: { icon: <FaServer />, color: "#10B981" },
  jwt: { icon: <SiJsonwebtokens />, color: "#D63AFF" },

  mongodb: { icon: <SiMongodb />, color: "#47A248" },
  mongoose: { icon: <SiMongoose />, color: "#E535AB" },
  nosql: { icon: <FaDatabase />, color: "#A855F7" },

  git: { icon: <FaGitAlt />, color: "#F05032" },
  redux: { icon: <SiRedux />, color: "#764ABC" },
  postman: { icon: <SiPostman />, color: "#FF6C37" },
  gsap: { icon: <SiGreensock />, color: "#88CE02" },
  npm: { icon: <SiNpm />, color: "#CB3837" },
};

export default function AboutPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Smooth slow reveal for Bio block
      gsap.from(".about-bio", {
        opacity: 0,
        y: 45,
        duration: 1.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-bio",
          start: "top 86%",
          once: true,
        },
      });

      // 2. Smooth staggered reveal for Stats cards
      gsap.from(".about-stat", {
        opacity: 0,
        y: 45,
        scale: 0.96,
        duration: 1.15,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-stats-container",
          start: "top 85%",
          once: true,
        },
      });

      // 3. Smooth reveal for Technical Skills Header
      gsap.from(".skills-header", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".skills-header",
          start: "top 86%",
          once: true,
        },
      });

      // 4. Smooth staggered reveal for the 4 Category Cards
      gsap.from(".tech-cat-card", {
        opacity: 0,
        y: 35,
        scale: 0.96,
        duration: 1.0,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".skills-grid",
          start: "top 84%",
          once: true,
        },
      });

      // 5. Smooth fade in for Marquee Strip
      gsap.from(".about-marquee", {
        opacity: 0,
        y: 35,
        duration: 1.3,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".about-marquee",
          start: "top 90%",
          once: true,
        },
      });

      if (trackRef.current) {
        marqueeTweenRef.current = gsap.to(trackRef.current, {
          xPercent: -50,
          duration: 32,
          ease: "linear",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => {
      marqueeTweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const marqueeItems = [...portfolioData.skills, ...portfolioData.skills];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-24 sm:px-10 md:px-16 md:py-32 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Editorial Bio & Highlight Metrics */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="about-bio lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              01 / About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              {portfolioData.profile.aboutTitle}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {portfolioData.profile.aboutDescription}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              {portfolioData.profile.location}
            </p>
          </div>

          <div className="about-stats-container grid gap-4 lg:col-span-5">
            {portfolioData.profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="about-stat surface-card flex flex-col justify-center gap-1.5 rounded-2xl px-6 py-5 transition-colors hover:border-[var(--accent-primary)]"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  {stat.label}
                </p>
                <p className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills Section Header */}
        <div className="skills-header mt-28 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl md:text-5xl">
            Technical{" "}
            <span className="bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-3.5 h-1 w-16 rounded-full bg-gradient-to-r from-[var(--accent-primary)] via-amber-400 to-[var(--accent-secondary)] opacity-90 shadow-[0_0_12px_var(--accent-glow)]"
          />
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            I&apos;ve gained proficiency in various technologies throughout my journey. Here are the key tools, libraries, and frameworks I use to build scalable, full-stack products.
          </p>
        </div>

        {/* 2x2 Grid of Category Cards */}
        <div className="skills-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CATEGORIES.map((cat) => {
            const catSkills = portfolioData.skills.filter(
              (s) => s.category === cat.category
            );
            return (
              <div
                key={cat.category}
                className="tech-cat-card surface-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-[var(--accent-primary)]/50 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
              >
                <div>
                  {/* Category Header: Icon + Title */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${cat.badgeBg} ${cat.iconColor} text-lg shadow-inner transition-transform duration-300 group-hover:scale-110`}
                    >
                      {cat.icon}
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Skills Pill Badges */}
                  <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
                    {catSkills.map((skill) => {
                      const detail = SKILL_DETAILS[skill.id];
                      return (
                        <div
                          key={skill.id}
                          className="group/chip inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-4 py-2 sm:px-4.5 sm:py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] shadow-sm transition-all duration-200 hover:scale-[1.04] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)] hover:shadow-[0_0_15px_var(--accent-glow)] select-none cursor-default"
                        >
                          <span
                            className="text-base sm:text-lg transition-transform duration-200 group-hover/chip:scale-110"
                            style={{ color: detail?.color ?? "var(--accent-primary)" }}
                          >
                            {detail?.icon ?? <FaReact />}
                          </span>
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Continuous Marquee Strip (Pause on Hover) */}
        <div
          className="about-marquee relative mt-16 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5"
          onMouseEnter={() => marqueeTweenRef.current?.pause()}
          onMouseLeave={() => marqueeTweenRef.current?.resume()}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[var(--bg-surface)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[var(--bg-surface)] to-transparent" />

          <div ref={trackRef} className="flex w-max items-center">
            {marqueeItems.map((skill, idx) => {
              const detail = SKILL_DETAILS[skill.id];
              return (
                <div
                  key={`${skill.id}-${idx}`}
                  className="flex items-center gap-3 px-8 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  <span
                    className="text-2xl"
                    style={{ color: detail?.color ?? "var(--accent-primary)" }}
                  >
                    {detail?.icon ?? <FaReact />}
                  </span>
                  <span className="font-mono text-sm whitespace-nowrap">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
