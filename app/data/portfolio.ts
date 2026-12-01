export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools & DevOps";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: string;
}

export type ProjectCategory = "All" | "Full Stack" | "Frontend";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  summary: string;
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  deploymentNote?: string;
}

export type JourneyItem =
  | {
      type: "photo";
      id: string;
      image: string;
      alt: string;
      caption?: string;
      tag?: string;
      aspect?: "portrait" | "landscape" | "square";
      offset?: "up" | "down" | "center";
    }
  | {
      type: "story";
      id: string;
      step: string;
      tag: string;
      title: string;
      sentence: string;
      quote?: string;
    };

export const portfolioData = {
  /**
   * Update your personal branding, contact email, CV file, and social links here.
   */
  profile: {
    name: "Sahla Sherin",
    brandShort: "Sahla",
    role: "MERN Stack Developer",
    headline: "Full-Stack MERN Developer",
    marqueeText: "MERN STACK DEVELOPER • FULL STACK ENGINEER",
    availability: "Open to Work",
    bio: "I build scalable, end-to-end web applications using MongoDB, Express.js, React, Node.js, Next.js, and TypeScript — pairing clean user interfaces with reliable APIs and database architecture.",
    aboutTitle: "Building scalable, responsive web applications from frontend to backend.",
    aboutDescription:
      "I'm a Full Stack Developer specializing in the MERN stack, with hands-on experience building responsive and user-friendly web applications. I work across the development process, from designing MongoDB schemas and building REST APIs to creating reusable interfaces with React and Next.js. I'm also familiar with TypeScript, Redux, and modern development practices. I enjoy solving problems, exploring new technologies, and continuously improving my development skills.",
    location: "KERALA, INDIA • OPEN TO OPPORTUNITIES",
    email: "sahlasherins86@gmail.com",
    cvUrl: "/CV/sahla.pdf",
    avatarUrl: "/sahla.jpeg",
    stats: [
      { label: "CORE STACK", value: "MERN Stack" },
      { label: "BACKEND & DATABASE", value: "Node.js · Express · MongoDB" },
      { label: "FRONTEND & STATE", value: "React · Next.js · TypeScript · Redux" },
    ],
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#journey" },
    { label: "Contact", href: "#contact" },
  ],

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sahla-sherin-/",
      handle: "sahla-sherin-",
    },
    {
      label: "GitHub",
      href: "https://github.com/SahlaSherin06",
      handle: "SahlaSherin06",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/sahhlaa__/",
      handle: "@sahhlaa__",
    },
  ],

  skills: [
    // Frontend
    { id: "react", name: "React", category: "Frontend", level: "Hooks & SPA" },
    { id: "next", name: "Next.js", category: "Frontend", level: "App Router & SSR" },
    { id: "ts", name: "TypeScript", category: "Frontend", level: "Type-Safe Apps" },
    { id: "js", name: "JavaScript", category: "Frontend", level: "ES2024+" },
    { id: "tailwind", name: "Tailwind CSS", category: "Frontend", level: "Responsive UI" },
    { id: "html", name: "HTML5", category: "Frontend", level: "Semantic & A11y" },
    { id: "css", name: "CSS3", category: "Frontend", level: "Layout & Grid" },

    // Backend
    { id: "node", name: "Node.js", category: "Backend", level: "Server Runtime" },
    { id: "express", name: "Express.js", category: "Backend", level: "REST APIs & Middleware" },
    { id: "rest", name: "REST APIs", category: "Backend", level: "API Architecture" },
    { id: "jwt", name: "JWT Auth", category: "Backend", level: "Auth & Security" },

    // Database
    { id: "mongodb", name: "MongoDB", category: "Database", level: "NoSQL Database" },
    { id: "mongoose", name: "Mongoose", category: "Database", level: "Schema Modeling" },
    { id: "nosql", name: "Database Design", category: "Database", level: "Aggregation & Indexing" },

    // Tools & DevOps
    { id: "git", name: "Git & GitHub", category: "Tools & DevOps", level: "Version Control" },
    { id: "redux", name: "Redux Toolkit", category: "Tools & DevOps", level: "State Management" },
    { id: "postman", name: "Postman", category: "Tools & DevOps", level: "API Testing" },
    { id: "gsap", name: "GSAP", category: "Tools & DevOps", level: "UI Motion" },
    { id: "npm", name: "npm / Vite", category: "Tools & DevOps", level: "Package & Tooling" },
  ] as SkillItem[],

  projects: [
    {
      id: "nira-matrimony",
      title: "NIRA",
      subtitle: "Full-Stack Matrimony Platform",
      category: "Full Stack",
      year: "2026",
      summary:
        "A modern, full-stack matrimony platform designed to help individuals find serious, compatible life partners with guided onboarding, multi-criteria filtering, and real-time Socket.IO messaging.",
      description:
        "NIRA is a modern, full-stack matrimony platform designed to help individuals find serious, compatible life partners. Built with Next.js, TypeScript, Node.js, and MongoDB, it offers a guided onboarding experience with client-side image compression, multi-criteria partner filtering, and real-time one-on-one messaging via Socket.IO. The platform also includes secure OTP and JWT authentication, Cloudinary media management, and a dedicated Admin Portal for live analytics, user moderation, and subscription management.",
      problem:
        "Individuals seeking serious life partners needed a structured, trustworthy matchmaking platform with smooth profile onboarding, multi-criteria discovery, and real-time private communication.",
      solution:
        "Built a full-stack Next.js, Node.js, and MongoDB architecture with client-side image compression, Cloudinary media handling, OTP & JWT authentication, Socket.IO real-time messaging, and an Admin Portal for analytics, moderation, and subscriptions.",
      highlights: [
        "Guided onboarding with client-side image compression & Cloudinary media management",
        "Multi-criteria partner filtering and real-time 1-on-1 chat via Socket.IO",
        "Secure OTP & JWT authentication plus a dedicated Admin Portal for live analytics, moderation & subscriptions",
      ],
      image: "/images/nira.png",
      imageAlt: "Preview screenshot of NIRA Matrimony Platform",
      tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Socket.IO", "Cloudinary", "JWT"],
      liveUrl: "https://nira-sandy.vercel.app/",
      githubUrl: "https://github.com/SahlaSherin06",
    },
    {
      id: "gracewell-healthcare",
      title: "Gracewell",
      subtitle: "Hospital Management & Appointment Platform",
      category: "Full Stack",
      year: "2026",
      summary:
        "A full-featured healthcare web application connecting patients, doctors, and hospital administrators — supporting specialist discovery, appointment scheduling, prescriptions, and clinic operations.",
      description:
        "Gracewell is a full-featured healthcare web application built with Next.js, TypeScript, and Tailwind CSS that connects patients, doctors, and hospital administrators in one place. Patients can browse specialists, book and reschedule appointments, and view their prescriptions and medical history, while doctors and admins manage schedules, patient records, and clinic operations through dedicated dashboards.",
      problem:
        "Coordinating specialist discovery, appointment booking, prescriptions, and clinic records across separate systems creates friction for patients, doctors, and administrators.",
      solution:
        "Engineered a unified healthcare platform using Next.js, TypeScript, and Tailwind CSS with dedicated role-based workflows and dashboards for patients, doctors, and hospital admins.",
      highlights: [
        "Patients can browse specialists, book and reschedule appointments effortlessly",
        "Access to digital prescriptions and personal medical history in one portal",
        "Dedicated doctor and admin dashboards for schedules, patient records & clinic operations",
      ],
      image: "/images/gracewell.png",
      imageAlt: "Preview screenshot of Gracewell Hospital Management Platform",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://gracewell-sandy.vercel.app/",
      githubUrl: "https://github.com/SahlaSherin06",
    },
    {
      id: "liora-jewels",
      title: "Liora Jewels",
      subtitle: "Luxury Jewelry MERN E-Commerce Platform",
      category: "Full Stack",
      year: "2026",
      summary:
        "A full-stack luxury jewelry e-commerce application built with the MERN stack, featuring real-time stock & price syncing, wishlist and cart persistence, and a complete Admin Dashboard.",
      description:
        "Liora Jewels is a full-stack e-commerce web application for a luxury jewelry store, built with the MERN stack (MongoDB, Express.js, React, and Node.js). Customers can browse collections, manage their wishlist and shopping cart with real-time stock and price syncing, and place orders securely. It also includes a dedicated Admin Dashboard for managing inventory (with soft-delete and restore), tracking orders, viewing analytics, and managing users, secured with JWT cookie authentication and Zod input validation.",
      problem:
        "Luxury storefronts require accurate real-time stock and price synchronization across carts and wishlists, along with safe inventory management and strict API validation.",
      solution:
        "Developed a MERN stack platform with real-time stock and price syncing, JWT cookie authentication, Zod schema validation, and an Admin Dashboard supporting inventory soft-delete/restore, order tracking, analytics, and user management.",
      highlights: [
        "Collection browsing with wishlist & cart real-time stock and price syncing",
        "Admin Dashboard for inventory (soft-delete & restore), order tracking, analytics & users",
        "Secured with HTTP-only JWT cookie authentication and Zod input validation",
      ],
      image: "/images/liora.jpeg",
      imageAlt: "Preview screenshot of Liora Jewels E-Commerce Storefront",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Zod"],
      githubUrl: "https://github.com/SahlaSherin06",
      deploymentNote: "Not Deployed Yet",
    },
  ] as ProjectItem[],

  /**
   * Journey gallery & story stream.
   * Add as many photos (`type: "photo"`) and sentences (`type: "story"`) as you want
   * in any order — the horizontal scroll length adapts automatically!
   */
  journey: [
    {
      type: "photo",
      id: "photo-presentation",
      image: "/images/presentation.jpeg",
      alt: "Delivering a technical presentation on stage",
      caption: "Technical Talk on Stage",
      tag: "Presentation",
      aspect: "portrait",
      offset: "up",
    },
    {
      type: "story",
      id: "story-communication",
      step: "01",
      tag: "Communication",
      title: "Technical Presentation",
      sentence:
        "Learning to speak clearly, break down technical concepts confidently, and communicate architecture decisions beyond writing code.",
      quote: "Confidence grows when knowledge is shared.",
    },
    {
      type: "photo",
      id: "photo-extra1",
      image: "/images/extra1.jpeg",
      alt: "Behind the scenes moment during the technical presentation",
      caption: "Behind the Scenes",
      tag: "Preparation",
      aspect: "portrait",
      offset: "down",
    },
    {
      type: "photo",
      id: "photo-quote",
      image: "/images/qoute.jpeg",
      alt: "Speaking during a quote and reflection session",
      caption: "Quote & Reflection Session",
      tag: "Storytelling",
      aspect: "portrait",
      offset: "up",
    },
    {
      type: "story",
      id: "story-leadership",
      step: "02",
      tag: "Leadership",
      title: "Quote Session",
      sentence:
        "Expressing ideas with authenticity and exploring how clear storytelling can motivate peers and spark collaborative energy.",
      quote: "Your voice matters more than you think.",
    },
    {
      type: "photo",
      id: "photo-extra2",
      image: "/images/extra2.jpeg",
      alt: "Audience and stage view from the quote session",
      caption: "Engaging the Room",
      tag: "Community",
      aspect: "portrait",
      offset: "down",
    },
    {
      type: "photo",
      id: "photo-topic",
      image: "/images/topic.jpeg",
      alt: "Introducing myself on stage to colleagues",
      caption: "Stage Introduction",
      tag: "Milestone",
      aspect: "portrait",
      offset: "up",
    },
    {
      type: "story",
      id: "story-introduction",
      step: "03",
      tag: "Milestone",
      title: "Stage Introduction",
      sentence:
        "A defining moment introducing my journey, creative interests, and passion for software engineering in front of colleagues and mentors.",
      quote: "Every meaningful journey starts with showing up authentically.",
    },
    {
      type: "photo",
      id: "photo-extra3",
      image: "/images/extra3.jpeg",
      alt: "Group interaction following the stage introduction",
      caption: "Team Collaboration & Growth",
      tag: "Teamwork",
      aspect: "portrait",
      offset: "down",
    },
    {
      type: "photo",
      id: "photo-bridgeon-talk",
      image: "/images/image3.jpeg",
      alt: "Speaking on the mic in front of the Bridgeon wall",
      caption: "Presenting at Bridgeon",
      tag: "Community",
      aspect: "portrait",
      offset: "up",
    },
    {
      type: "story",
      id: "story-consistency",
      step: "04",
      tag: "Growth",
      title: "Consistent Practice & Focus",
      sentence:
        "Balancing active community sessions at Bridgeon with quiet, focused study — sharpening problem-solving skills and engineering discipline every day.",
      quote: "Small daily focus compounds into lasting mastery.",
    },
    {
      type: "photo",
      id: "photo-deep-focus",
      image: "/images/image4.jpeg",
      alt: "Focused note-taking and learning at the desk",
      caption: "Deep Focus & Note-Taking",
      tag: "Learning",
      aspect: "portrait",
      offset: "down",
    },
  ] as JourneyItem[],
};
