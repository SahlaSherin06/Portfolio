"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import {
  FaCheck,
  FaCopy,
  FaDownload,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";
import { portfolioData } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  LinkedIn: <FaLinkedinIn />,
  GitHub: <FaGithub />,
  Instagram: <FaInstagram />,
};

export default function ContactPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Smooth slow reveal for Contact Info (Left)
      gsap.from(".contact-info", {
        opacity: 0,
        y: 50,
        duration: 1.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".contact-info",
          start: "top 85%",
          once: true,
        },
      });

      // 2. Smooth slow reveal for Contact Form (Right)
      gsap.from(".contact-form", {
        opacity: 0,
        y: 60,
        scale: 0.97,
        duration: 1.35,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".contact-form",
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is blocked
      window.location.href = `mailto:${portfolioData.profile.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          text: data.error || "Unable to send your message right now.",
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Thank you! Your message has been received.",
      });
      setFormState({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending message. Please try again.",
      });
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-24 sm:px-10 md:px-16 md:py-32 lg:px-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Info & Direct Actions */}
        <div className="contact-info lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            04 / Contact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Let’s build something meaningful together
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
            Open to MERN stack developer roles, full-stack web applications, and collaborative product work. Drop a message or copy my email directly.
          </p>

          {/* Direct Email Copy & CV */}
          <div className="mt-8 space-y-4">
            <div className="surface-card flex items-center justify-between gap-3 rounded-2xl p-4">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                >
                  {portfolioData.profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
              >
                {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <a
              href={portfolioData.profile.cvUrl}
              download
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <FaDownload className="text-xs" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-4">
            {portfolioData.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-lg text-[var(--text-secondary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                {SOCIAL_ICONS[social.label]}
              </a>
            ))}
          </div>
        </div>

        {/* Right Interactive Form */}
        <div className="contact-form lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="surface-card space-y-5 rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, email: e.target.value }))
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formState.subject}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, subject: e.target.value }))
                }
                placeholder="Project collaboration or role opportunity"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                placeholder="Tell me a little about your project or idea..."
                className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            {status.type !== "idle" && status.text && (
              <p
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${
                  status.type === "error"
                    ? "border-rose-500/30 bg-rose-500/10 text-rose-400"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                }`}
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              disabled={status.type === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-8 py-3.5 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_0_28px_var(--accent-glow)] transition-all hover:brightness-110 disabled:opacity-60 cursor-pointer"
            >
              <FaPaperPlane className="text-xs" />
              <span>
                {status.type === "submitting" ? "Sending..." : "Send Message"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
