"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";
import { portfolioData, type JourneyItem } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

type PhotoItem = Extract<JourneyItem, { type: "photo" }>;

const ASPECT_CLASSES: Record<NonNullable<PhotoItem["aspect"]>, string> = {
  portrait:
    "w-[230px] h-[300px] sm:w-[270px] sm:h-[360px] lg:w-[300px] lg:h-[400px]",
  landscape:
    "w-[290px] h-[220px] sm:w-[370px] sm:h-[260px] lg:w-[430px] lg:h-[300px]",
  square:
    "w-[250px] h-[250px] sm:w-[290px] sm:h-[290px] lg:w-[330px] lg:h-[330px]",
};

const OFFSET_CLASSES: Record<NonNullable<PhotoItem["offset"]>, string> = {
  up: "-translate-y-3 sm:-translate-y-5",
  down: "translate-y-3 sm:translate-y-5",
  center: "translate-y-0",
};

export default function Highlights() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  const allPhotos = useMemo(
    () => portfolioData.journey.filter((item): item is PhotoItem => item.type === "photo"),
    []
  );

  const selectedIndex = useMemo(
    () => (selectedPhotoId ? allPhotos.findIndex((p) => p.id === selectedPhotoId) : -1),
    [allPhotos, selectedPhotoId]
  );

  const selectedPhoto = selectedIndex >= 0 ? allPhotos[selectedIndex] : null;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const getScrollDistance = () => {
        if (!trackRef.current) return 0;
        return Math.max(0, trackRef.current.scrollWidth - window.innerWidth);
      };

      gsap.to(trackRef.current, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${Math.max(800, getScrollDistance() * 1.15)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          refreshPriority: 1,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });
    }, sectionRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 300);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPhotoId(null);
      } else if (e.key === "ArrowRight") {
        const nextIdx = (selectedIndex + 1) % allPhotos.length;
        setSelectedPhotoId(allPhotos[nextIdx].id);
      } else if (e.key === "ArrowLeft") {
        const prevIdx = (selectedIndex - 1 + allPhotos.length) % allPhotos.length;
        setSelectedPhotoId(allPhotos[prevIdx].id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [allPhotos, selectedIndex, selectedPhoto]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div
        ref={pinRef}
        className="relative flex h-screen min-h-[620px] w-full flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-10"
      >
        {/* Top Ambient Status & Progress Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)] shadow-[0_0_10px_var(--accent-primary)]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              03 / Journey
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] sm:inline">
              Scroll to explore
            </span>
            <div className="h-1 w-24 overflow-hidden rounded-full bg-[var(--border-subtle)] sm:w-40">
              <div
                ref={progressRef}
                className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
              />
            </div>
          </div>
        </div>

        {/* Horizontal Moving Track */}
        <div className="relative flex flex-1 items-center overflow-visible motion-reduce:overflow-x-auto">
          <div
            ref={trackRef}
            className="relative flex w-max items-center gap-8 px-6 sm:gap-14 sm:px-14 lg:gap-16 lg:px-24"
          >
            {/* Connecting Horizontal Timeline Ribbon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--border-subtle)] to-transparent"
            />

            {/* Intro Slide */}
            <div className="relative z-10 w-[82vw] shrink-0 pr-4 sm:w-[390px] lg:w-[440px]">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                Visual Storyline
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
                Moments That{" "}
                <span className="text-[var(--accent-primary)]">Shaped</span> My Growth
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Beyond code — presenting technical ideas, engaging audiences, and growing through collaboration.
              </p>
              <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 font-mono text-xs text-[var(--text-secondary)]">
                <span>Scroll down to glide</span>
                <FaArrowRight className="text-[var(--accent-primary)]" />
              </div>
            </div>

            {/* Interleaved Photos & Sentences */}
            {portfolioData.journey.map((item) => {
              if (item.type === "photo") {
                const aspectCls = ASPECT_CLASSES[item.aspect ?? "portrait"];
                const offsetCls = OFFSET_CLASSES[item.offset ?? "center"];

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPhotoId(item.id)}
                    aria-label={`View photo: ${item.caption ?? item.alt}`}
                    className={`group relative z-10 shrink-0 cursor-zoom-in overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-left shadow-2xl transition-all duration-300 hover:border-[var(--accent-primary)]/70 hover:shadow-[0_12px_36px_var(--accent-glow)] ${aspectCls} ${offsetCls}`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-2xl">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 230px, (max-width: 1024px) 270px, 300px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

                      {item.tag && (
                        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                          {item.tag}
                        </span>
                      )}

                      {item.caption && (
                        <div className="absolute right-4 bottom-3 left-4">
                          <p className="font-display text-sm font-semibold text-white sm:text-base">
                            {item.caption}
                          </p>
                        </div>
                      )}
                    </div>
                  </button>
                );
              }

              // Story / Sentence Block Between Photos
              return (
                <article
                  key={item.id}
                  className="relative z-10 w-[78vw] shrink-0 px-2 sm:w-[340px] sm:px-4 lg:w-[390px]"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] font-mono text-xs font-semibold text-[var(--accent-primary)] shadow-[0_0_12px_var(--accent-glow)]">
                      {item.step}
                    </span>
                    <span className="rounded-full bg-[var(--accent-glow)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {item.sentence}
                  </p>

                  {item.quote && (
                    <blockquote className="mt-5 border-l-2 border-[var(--accent-primary)] pl-4 text-xs italic text-[var(--text-muted)] sm:text-sm">
                      “{item.quote}”
                    </blockquote>
                  )}
                </article>
              );
            })}

            {/* Outro / Next Chapter Card */}
            <div className="relative z-10 flex w-[75vw] shrink-0 flex-col items-start justify-center pl-4 sm:w-[320px]">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                Next Chapter
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                Always building &amp; growing.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Looking forward to collaborating on impactful products and engineering challenges.
              </p>
              <a
                href="#contact"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] px-6 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_0_24px_var(--accent-glow)] transition-transform hover:scale-[1.03]"
              >
                <span>Let&apos;s Connect</span>
                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Subtle Counter */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 text-xs text-[var(--text-muted)] sm:px-10">
          <span className="font-mono">{allPhotos.length} Moments Captured</span>
          <span className="font-mono">Click any photo to expand</span>
        </div>
      </div>

      {/* Lightbox Modal for Photo Inspection */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption ?? selectedPhoto.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setSelectedPhotoId(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhotoId(null)}
              aria-label="Close photo preview"
              className="absolute -top-12 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <FaTimes />
            </button>

            <div className="relative h-[68vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/40 sm:h-[75vh]">
              <Image
                src={selectedPhoto.image}
                alt={selectedPhoto.alt}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between gap-4 text-white">
              <div>
                <p className="font-display text-base font-semibold sm:text-lg">
                  {selectedPhoto.caption ?? selectedPhoto.alt}
                </p>
                {selectedPhoto.tag && (
                  <p className="font-mono text-xs text-amber-400">{selectedPhoto.tag}</p>
                )}
              </div>

              {allPhotos.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => {
                      const prevIdx =
                        (selectedIndex - 1 + allPhotos.length) % allPhotos.length;
                      setSelectedPhotoId(allPhotos[prevIdx].id);
                    }}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-amber-400 hover:text-amber-400"
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => {
                      const nextIdx = (selectedIndex + 1) % allPhotos.length;
                      setSelectedPhotoId(allPhotos[nextIdx].id);
                    }}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:border-amber-400 hover:text-amber-400"
                  >
                    <FaChevronRight />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
