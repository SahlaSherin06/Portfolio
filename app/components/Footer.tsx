"use client";

import { useEffect, useRef } from "react";
import { FaArrowUp } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const topBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Footer reveal
    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
        },
      });

      // Back-to-top button appear after scroll
      gsap.fromTo(
        topBtnRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: document.body,
            start: "top -300",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* FOOTER */}
      <footer
        ref={footerRef}
        className="bg-[#f6f6f4] px-6 md:px-24 py-12 border-t border-gray-300"
      >
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <p className="footer-reveal text-gray-600 text-sm">
            © {new Date().getFullYear()} Sahla Sherin. All rights reserved.
          </p>
        </div>
      </footer>

      {/* BACK TO TOP FLOATING BUTTON */}
      <button
        ref={topBtnRef}
        onClick={scrollToTop}
        aria-label="Back to top"
        className="
          fixed bottom-6 right-6
          z-[999]
          w-12 h-12
          rounded-full
          bg-black text-white
          flex items-center justify-center
          shadow-lg
          hover:scale-110
          transition-transform duration-300
        "
      >
        <FaArrowUp />
      </button>
    </>
  );
}
