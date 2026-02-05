"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiRedux,SiTailwindcss,SiTypescript,SiNextdotjs,SiGreensock,} from "react-icons/si";

export default function AboutPage() {
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const skillsTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
	 /* ABOUT TEXT FADE-IN */
	 gsap.from(aboutRef.current, {
		opacity: 0,
		y: 60,
		duration: 1.2,
		ease: "power3.out",
		scrollTrigger: {
		  trigger: aboutRef.current,
		  start: "top 85%",
		},
	 });

	 /* SKILLS FADE-IN */
	 if (skillsRef.current) {
		gsap.from(skillsRef.current, {
		  opacity: 0,
		  y: 40,
		  duration: 1.2,
		  ease: "power3.out",
		  scrollTrigger: {
			 trigger: skillsRef.current,
			 start: "top 80%",
		  },
		});
	 }

	 /* AUTO SCROLLING SKILLS */
	 if (skillsTrackRef.current) {
		const track = skillsTrackRef.current;
		const totalWidth = track.scrollWidth / 2; 

		gsap.to(track, {
		  x: -totalWidth,
		  duration: 25, 
		  ease: "linear",
		  repeat: -1,
		});
	 }
  }, []);

  return (
	 <section className="bg-[#f6f6f4] px-6 md:px-24 py-32 overflow-hidden">
		{/* ABOUT */}
		<div
		  ref={aboutRef}
		  className="max-w-4xl mx-auto text-center mb-24 md:mb-32"
		>
		  <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-gray-600">
			 About Me
		  </h2>

		  <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
			 I’m a frontend developer who loves crafting clean, responsive,
			 and animated interfaces. I focus on performance, accessibility, and
			 smooth user experiences using modern tools and frameworks.
		  </p>
		</div>

		{/* SKILLS */}
		<div ref={skillsRef} className="relative overflow-hidden">
		  <h3 className="text-2xl md:text-3xl font-semibold mb-10 text-center  text-gray-600">
			 Skills
		  </h3>

		  <div
			 ref={skillsTrackRef}
			 className="flex gap-20 items-center  text-gray-400"
		  >
			 {[
				<Skill icon={<FaHtml5 />} name="HTML5" key="html" />,
				<Skill icon={<FaCss3Alt />} name="CSS3" key="css" />,
				<Skill icon={<FaJs />} name="JavaScript" key="js" />,
				<Skill icon={<FaReact />} name="React" key="react" />,
				<Skill icon={<SiRedux />} name="Redux" key="redux" />,
				<Skill icon={<SiTailwindcss />} name="Tailwind CSS" key="tailwind" />,
				<Skill icon={<SiTypescript />} name="TypeScript" key="ts" />,
				<Skill icon={<SiNextdotjs />} name="Next.js" key="next" />,
				<Skill icon={<SiGreensock />} name="GSAP" key="gsap" />,
			 ].concat(
				[
				  <Skill icon={<FaHtml5 />} name="HTML5" key="html2" />,
				  <Skill icon={<FaCss3Alt />} name="CSS3" key="css2" />,
				  <Skill icon={<FaJs />} name="JavaScript" key="js2" />,
				  <Skill icon={<FaReact />} name="React" key="react2" />,
				  <Skill icon={<SiRedux />} name="Redux" key="redux2" />,
				  <Skill icon={<SiTailwindcss />} name="Tailwind CSS" key="tailwind2" />,
				  <Skill icon={<SiTypescript />} name="TypeScript" key="ts2" />,
				  <Skill icon={<SiNextdotjs />} name="Next.js" key="next2" />,
				  <Skill icon={<SiGreensock />} name="GSAP" key="gsap2" />,
				]
			 )}
		  </div>
		</div>
	 </section>
  );
}

/* ---------------- COMPONENT ---------------- */

function Skill({ icon, name }: { icon: React.ReactNode; name: string }) {
  return (
	 <div className="flex flex-col items-center min-w-[140px]">
		<div className="text-5xl text-black mb-3">{icon}</div>
		<p className="text-base font-medium">{name}</p>
	 </div>
  );
}
