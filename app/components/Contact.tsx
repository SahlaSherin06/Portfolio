"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";

export default function ContactPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-reveal", {
        opacity: 0,
        y: 50,
        duration: 1.2,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f6f6f4] min-h-screen flex items-center justify-center px-6 md:px-24"
    >
      <div className="max-w-4xl text-center">

        {/* TITLE */}
        <h2 className="cta-reveal text-5xl md:text-6xl font-semibold leading-tight text-gray-500">
          Let’s build something <br /> meaningful together
        </h2>

        {/* SUBTEXT */}
        <p className="cta-reveal mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
          I’m always open to discussing new ideas, creative projects,
          or opportunities to collaborate.
        </p>

 {/* CTA BUTTONS */}
<div className="cta-reveal mt-12 flex flex-col sm:flex-row gap-4 justify-center">
  {/* Email */}
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=sahlasherins86@gmail.com&su=Portfolio Contact"
  target="_blank"
  className="inline-block px-10 py-4 rounded-full
             bg-black text-white text-lg font-medium
             hover:bg-gray-800 transition-all duration-300"
>
  Start a conversation
</a>


  {/* Download CV */}
  <a
    href="/CV/sahla.pdf"
    download
    className="inline-block px-10 py-4 rounded-full
               border border-black text-black text-lg font-medium
               hover:bg-black hover:text-white transition-all duration-300"
  >
    Download CV
  </a>
</div>

        {/* SOCIAL ICONS */}
        <div className="cta-reveal mt-16 flex justify-center gap-8">
          <Social href="https://www.linkedin.com/in/sahla-sherin-/" label="LinkedIn">
            <FaLinkedinIn />
          </Social>

          <Social href="https://github.com/SahlaSherin06" label="GitHub">
            <FaGithub />
          </Social>

          <Social href="https://www.instagram.com/sahhlaa__/" label="Instagram">
            <FaInstagram />
          </Social>
        </div>
      </div>
    </section>
  );
}

/* ---------- SOCIAL ICON ---------- */

function Social({ 
  href,
  children,
  label,
}: {
  href: string;
  children: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      className="w-14 h-14 flex items-center justify-center
                 rounded-full border border-gray-300
                 text-xl text-gray-700
                 hover:bg-black hover:text-white hover:border-black
                 transition-all duration-300"
    >
      {children}
    </a>
  );
}
