"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!navRef.current) return;

    gsap.from(navRef.current, {
      y: -40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50
                 bg-white/70 backdrop-blur-md
                 border-b border-gray-200"
    >
    <nav className="flex items-center justify-center px-6 md:px-24 h-16">
      <div className="text-xl font-semibold text-black">
          Sahla Sherin<span className="text-gray-500">.</span>
      </div>
    </nav>

    </header>
  );
}
