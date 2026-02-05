"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Highlights() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 50%",          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f6f6f4] px-6 md:px-24 py-16 md:py-20"
    >
      {/* TITLE */}
      <div className="reveal mb-16 md:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold  text-gray-600">
          Highlights
        </h2>
        <p className="mt-2 sm:mt-3 text-gray-500">
          Moments that shaped my journey
        </p>
      </div>

      {/* SECTION 1 */}
      <HighlightItem 
        image="/images/presentation.jpeg"
        extra="/images/extra1.jpeg"
        title="Technical Presentation"
        desc="Learning to speak clearly, explain ideas confidently, and grow beyond just writing code."
        align="left"
      />

      <Quote text="Confidence grows when knowledge is shared." />

      {/* SECTION 2 */}
      <HighlightItem
        image="/images/qoute.jpeg"
        extra="/images/extra2.jpeg"
        title="Quote Session"
        desc="Expressing thoughts with authenticity and understanding how words can inspire others."
        align="right"
      />

      <Quote text="Your voice matters more than you think." />

      {/* SECTION 3 */}
      <HighlightItem
        image="/images/topic.jpeg"
        extra="/images/extra3.jpeg"
        title="Self introduction"
        desc="A confident moment where I introduced myself on stage, sharing my journey, interests, and passion for learning while connecting with my colleagues."
        align="left"
      />
    </section>
  );
}

/* ---------------- COMPONENTS ---------------- */

function HighlightItem({
  image,
  extra,
  title,
  desc,
  align,
}: {
  image: string;
  extra: string;
  title: string;
  desc: string;
  align: "left" | "right";
}) {
  return (
    <div
      className={`reveal mb-16 md:mb-24 relative flex flex-col md:flex-row text-gray-400 ${
        align === "right" ? "md:flex-row-reverse" : ""
      } items-center gap-8 md:gap-12`}
    >
      {/* MAIN IMAGE */}
      <img
        src={image}
        className="w-48 sm:w-56 md:w-60 rounded-3xl shadow-lg z-10"
      />

      {/* TEXT */}
      <div className="max-w-md z-10 text-center md:text-left">
        <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-2 sm:mb-3">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-base">
          {desc}
        </p>
      </div>

      {/* EXTRA IMAGE (hover floating) */}
      <img
        src={extra}
        className={`w-28 h-36 sm:w-32 sm:h-44 md:w-40 md:h-60 object-cover rounded-2xl shadow-md opacity-90 absolute top-1/2 -translate-y-1/2 transition-transform duration-500 hover:scale-105 ${
          align === "left" ? "right-[80px] sm:right-[60px]" : "left-[80px] sm:left-[60px]"
        }`}
      />
    </div>
  );
}

function Quote({ text }: { text: string }) {
  return (
    <p className="reveal mb-16 md:mb-24 text-center text-lg sm:text-xl md:text-xl italic text-gray-700 max-w-2xl mx-auto">
      “{text}”
    </p>
  );
}
