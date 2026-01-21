
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function HomeHero() {
  const bgTextRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    //BACKGROUND TEXT ANIMATION//
    const bgTl = gsap.timeline();

    bgTl
      // ENTRY animation on page load
      .from(bgTextRef.current, {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      // CONTINUOUS horizontal movement
      .to(bgTextRef.current, {
        x: "-50%",
        duration: 35,
        repeat: -1,
        ease: "linear",
      });

    /* ---------- MAIN CONTENT ANIMATION ---------- */
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
    });

    tl.from(".hero-name", {
      y: 40,
      opacity: 0,
      duration: 0.8,
    })
      .from(
        ".hero-role",
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.4"
      )
      .from(
        ".hero-bio",
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
        },
        "-=0.3"
      )
      .from(
        imageRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.6"
      );

  }, []);

  return (
    <section
      className="relative min-h-screen bg-[#f6f6f4] overflow-hidden
                 px-6 md:px-24 pt-28 flex items-center"
    >
      {/* BACKGROUND MOVING TEXT */}
      <div className="absolute top-28 left-0 w-full overflow-hidden pointer-events-none z-0">
        <div
          ref={bgTextRef}
          className="flex gap-16 whitespace-nowrap
                     text-[80px] md:text-[120px]
                     font-bold text-gray-400/20 "
        >
          <span>FRONTEND DEVELOPER</span>
          <span>FRONTEND DEVELOPER</span>
          <span>FRONTEND DEVELOPER</span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center max-w-6xl w-full">
        {/* TEXT CONTENT */}
        <div>
          <h1 className="hero-name text-5xl md:text-6xl font-semibold text-black mb-4">
            Sahla Sherin
          </h1>

          <h2 className="hero-role text-xl md:text-2xl text-gray-700 mb-6">
            Frontend Developer
          </h2>

          <p className="hero-bio text-lg text-gray-600 leading-relaxed max-w-xl">
            I build modern, responsive, and animated web interfaces using
            React, Next.js, Tailwind CSS, and GSAP — focusing on clean UI,
            performance, and smooth user experiences.
          </p>

        </div>

        {/* IMAGE */}
        <div
          ref={imageRef}
          className="w-64 md:w-80 aspect-[3/4]
                     rounded-xl overflow-hidden
                     border border-gray-200 shadow-lg"
        >
          <img
            src="/images/sahla.jpeg"
            alt="Sahla Sherin"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
