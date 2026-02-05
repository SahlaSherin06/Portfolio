"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Example projects
  const projects = [
    {
      title: "E-Commerce Website",
      desc: "A full-featured online store with product listing, filtering, wishlist, and cart management.",
      image: "/images/ecommerce.jpeg",
      tech: ["React", "Redux", "Tailwind CSS"],
    },
    {
      title: "Portfolio Website",
      desc: "My personal portfolio showcasing my projects, skills, and journey.",
      image: "/images/portfolio.jpeg",
      tech: ["Next.js", "Tailwind CSS", "GSAP","TypeScript"],
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-[#f6f6f4] px-6 md:px-24 py-20"
    >
      {/* TITLE */}
      <div className="mb-16 text-center reveal">
        <h2 className="text-4xl md:text-5xl font-semibold text-gray-600">
          Projects
        </h2>
        <p className="mt-3 text-gray-500">
          Some of the work I’m proud of
        </p>
      </div>

      {/* PROJECT CARDS */}
      <div className="space-y-24">
        {projects.map((project, idx) => (
          <ProjectCard
            key={idx}
            title={project.title}
            desc={project.desc}
            image={project.image}
            tech={project.tech}
            align={idx % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------------- COMPONENTS ---------------- */
function ProjectCard({
  title,
  desc,
  image,
  tech,
  align,
}: {
  title: string;
  desc: string;
  image: string;
  tech: string[];
  align: "left" | "right";
}) {
  return (
    <div
      className={`project-card group flex flex-col md:flex-row items-center gap-12 reveal text-gray-400 ${
        align === "right" ? "md:flex-row-reverse" : ""
      } 
      transition-all duration-500 ease-out
      hover:-translate-y-4`}
    >
      {/* IMAGE WRAPPER */}
      <div className="relative w-full md:w-2/5 overflow-hidden rounded-3xl shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
        {/* IMAGE */}
        <img
          src={image}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* SOFT OVERLAY */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* CONTENT */}
      <div className="md:max-w-md transition-transform duration-500 group-hover:-translate-y-2">
        <h3 className="text-2xl font-semibold mb-3">
          {title}
        </h3>

        <p className="text-gray-600 mb-4">
          {desc}
        </p>

        <div className="flex flex-wrap gap-2">
          {tech.map((t, i) => (
            <span
              key={i}
              className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full
                         transition-colors duration-300 group-hover:bg-black group-hover:text-white"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
