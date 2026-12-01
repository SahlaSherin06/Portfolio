"use client";

import { useEffect, useRef } from "react";
import { FaArrowUp } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const topBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-content", {
        opacity: 0,
        y: 25,
        duration: 1.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 95%",
          once: true,
        },
      });

      if (topBtnRef.current) {
        gsap.fromTo(
          topBtnRef.current,
          { opacity: 0, y: 18, pointerEvents: "none" },
          {
            opacity: 1,
            y: 0,
            pointerEvents: "auto",
            duration: 0.35,
            scrollTrigger: {
              trigger: document.body,
              start: "300px top",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        ref={footerRef}
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-10 sm:px-10 md:px-16 lg:px-24"
      >
        <div className="footer-content mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-sm text-[var(--text-muted)]">
            © {new Date().getFullYear()} {portfolioData.profile.name}. Built with Next.js, TypeScript & Tailwind CSS.
          </p>

          <ul className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
            {portfolioData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-[var(--accent-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>

      <button
        ref={topBtnRef}
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="fixed right-6 bottom-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[var(--accent-foreground)] shadow-[0_0_24px_var(--accent-glow)] transition-transform duration-300 hover:scale-110 cursor-pointer"
      >
        <FaArrowUp />
      </button>
    </>
  );
}
