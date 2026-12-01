"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { portfolioData } from "../data/portfolio";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sectionIds = ["home", "about", "projects", "journey", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      <header
        ref={navRef}
        className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 md:px-12 pointer-events-none"
      >
        <div className="mx-auto max-w-5xl pointer-events-auto">
          <nav
            aria-label="Primary navigation"
            className="glass-panel flex h-14 items-center justify-between rounded-2xl px-4 sm:px-6 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          >
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)] transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
                <polyline points="3,7 12,12 21,7" />
                <line x1="12" y1="12" x2="12" y2="22" />
              </svg>
            </span>
            <span className="font-display text-base">
              {portfolioData.profile.brandShort}
              <span className="text-[var(--accent-primary)]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {portfolioData.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--accent-glow)] text-[var(--accent-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-9 w-14 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
              suppressHydrationWarning
            >
              <span
                suppressHydrationWarning
                className={`flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-primary)] text-xs text-[var(--accent-foreground)] shadow-sm transition-transform duration-300 ${
                  theme === "dark" ? "translate-x-5" : "translate-x-0"
                }`}
              >
                {theme === "dark" ? <FaMoon /> : <FaSun />}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 md:hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            <ul className="flex flex-col gap-1.5">
              {portfolioData.navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "border border-[var(--accent-primary)]/30 bg-[var(--accent-glow)] text-[var(--accent-primary)]"
                          : "text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-primary)]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
    </>
  );
}
