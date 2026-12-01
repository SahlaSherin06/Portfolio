"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  FaArrowRight,
  FaDownload,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (bgTextRef.current) {
        gsap.to(bgTextRef.current, {
          xPercent: -50,
          duration: 42,
          repeat: -1,
          ease: "linear",
        });
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 45,
        opacity: 0,
        duration: 1.15,
        stagger: 0.12,
        clearProps: "transform,opacity",
      }).from(
        ".hero-visual",
        {
          y: 55,
          scale: 0.94,
          opacity: 0,
          duration: 1.35,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        "-=0.6"
      );

      gsap.to(".hero-parallax", {
        y: -35,
        opacity: 0.88,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--bg-primary)] px-6 pt-28 pb-16 sm:px-10 md:px-16 lg:px-24"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, var(--accent-glow), transparent 72%)",
        }}
      />

      {/* Seamless Background Marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-0 w-full overflow-hidden select-none opacity-[0.03]"
      >
        <div
          ref={bgTextRef}
          className="flex w-max whitespace-nowrap font-display text-[68px] font-bold tracking-tight text-[var(--text-primary)] md:text-[116px]"
        >
          <span className="pr-16">{portfolioData.profile.marqueeText}</span>
          <span className="pr-16">{portfolioData.profile.marqueeText}</span>
        </div>
      </div>

      {/* Main Split Hero Grid */}
      <div className="hero-parallax relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy & Actions */}
        <div className="lg:col-span-7">
          <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--accent-glow)] px-4 py-1.5 text-xs font-medium text-[var(--accent-primary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{portfolioData.profile.availability}</span>
            <span className="text-[var(--text-muted)]">•</span>
            <span className="font-mono text-[var(--text-primary)]">
              {portfolioData.profile.name}
            </span>
          </div>

          <h1 className="hero-stagger font-display text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Full-Stack{" "}
            <span className="text-[var(--accent-primary)]">
              MERN
            </span>{" "}
            Developer
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {portfolioData.profile.bio}
          </p>

          {/* Primary CTAs */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_0_26px_var(--accent-glow)] transition-transform duration-200 hover:scale-[1.02] hover:brightness-110"
            >
              <span>View Projects</span>
              <FaArrowRight className="text-xs transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href={portfolioData.profile.cvUrl}
              download
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <FaDownload className="text-xs" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Quick Socials */}
          <div className="hero-stagger mt-10 flex items-center gap-5 text-sm text-[var(--text-muted)]">
            <span className="font-mono text-xs uppercase tracking-wider">Connect</span>
            <div className="h-px w-8 bg-[var(--border-subtle)]" />
            <div className="flex items-center gap-3">
              {portfolioData.socials
                .filter((s) => s.label === "GitHub" || s.label === "LinkedIn")
                .map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  >
                    {social.label === "GitHub" ? <FaGithub /> : <FaLinkedinIn />}
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Right Portrait Photo Card */}
        <div className="hero-visual flex justify-center lg:col-span-5 lg:justify-end">
          <div className="group relative w-72 sm:w-80 md:w-[350px]">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[28px] opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-90"
              style={{ background: "var(--accent-glow)" }}
            />
            <div className="surface-card relative aspect-[4/5] overflow-hidden rounded-3xl border-amber-500/30 p-2.5 shadow-2xl transition-colors duration-300 group-hover:border-[var(--accent-primary)]">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={portfolioData.profile.avatarUrl}
                  alt={`${portfolioData.profile.name} — ${portfolioData.profile.role}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 288px, (max-width: 768px) 320px, 350px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
