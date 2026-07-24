"use client";

import Image from "next/image";
import { 
  Github, 
  Sparkles,
  Lock
} from "lucide-react";
import { motion, Variants } from "framer-motion";

interface ProjectItem {
  id: string;
  title: string;
  isFeatured?: boolean;
  inDevelopment?: boolean;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  bannerImage: string;
}

export default function Projects() {
  // Premium staggered reveal animation variants
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Reordered projects: 1st AI Recipe Generator, 2nd ATS Resume Checker, 3rd NOVA OS
  const projects: ProjectItem[] = [
    {
      id: "ai-recipe-generator",
      title: "AI Recipe Generator",
      isFeatured: true,
      description: "AI-powered application that generates personalized recipes from user ingredients.",
      highlights: [
        "AI-generated recipe recommendations",
        "Ingredient-based search",
        "Responsive user interface",
        "Reusable React & TypeScript components",
      ],
      techStack: ["TypeScript", "React"],
      githubUrl: "https://github.com/gopisardhana4674-cloud/AI-Recipe",
      bannerImage: "/assets/ai_recipe_banner.jpg",
    },
    {
      id: "ats-resume-checker",
      title: "ATS Resume Checker",
      isFeatured: false,
      description: "Web application that evaluates resumes for ATS compatibility and provides optimization suggestions.",
      highlights: [
        "Resume upload and analysis",
        "ATS compatibility checking",
        "Resume optimization suggestions",
        "Responsive UI & interactive experience",
      ],
      techStack: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/gopisardhana4674-cloud/ATS-PROJECT",
      bannerImage: "/assets/ats_checker_banner.jpg",
    },
    {
      id: "nova-os",
      title: "NOVA OS – Enterprise AI Operating System",
      isFeatured: false,
      inDevelopment: true,
      description: "Modular AI-powered operating system for conversational AI, intelligent workflow orchestration, and task automation.",
      highlights: [
        "Modular AI operating system architecture",
        "Conversational AI with workflow orchestration",
        "Scalable backend using NestJS and PostgreSQL",
        "Real-time communication with WebSockets",
        "Cross-platform execution with Tauri & React",
        "Containerized deployment with Docker",
      ],
      techStack: [
        "TypeScript",
        "React",
        "NestJS",
        "PostgreSQL",
        "Tauri",
        "REST APIs",
        "WebSockets",
        "Docker",
      ],
      bannerImage: "/assets/nova_os_banner.jpg",
    },
  ];

  return (
    <section 
      id="projects" 
      className="py-24 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40 select-none bg-transparent"
      aria-label="Featured Projects"
    >
      
      {/* Section Header */}
      <div className="mb-16">
        <span className="text-[10px] font-mono tracking-widest text-[#00F5FF] uppercase bg-[#00F5FF]/10 px-2.5 py-1 rounded-md border border-cyan-500/30">
          FEATURED PROJECTS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight heading-gradient mt-4">
          Featured Projects
        </h2>
        <p className="text-[#94A3B8] text-sm max-w-xl mt-2 leading-relaxed font-sans">
          Projects that showcase my expertise in AI, Full-Stack Development, Backend Engineering, and Modern Software Design.
        </p>
      </div>

      {/* Projects Grid: Desktop 3 columns, Tablet 2 columns, Mobile 1 column */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            whileHover={{ y: -4 }}
            className="flex flex-col h-full"
          >
            {/* Premium Glass RGB Card Container */}
            <div className="card-dark rgb-gradient-border rounded-2xl overflow-hidden flex flex-col justify-between h-full group">
              
              <div className="space-y-4">
                
                {/* Product Showcase AI Banner with Image Zoom Effect */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#0B0F19] border-b border-cyan-500/20">
                  <Image
                    src={project.bannerImage}
                    alt={`${project.title} Product Banner Showcase`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/30 to-transparent" />

                  {/* Featured Badge */}
                  {project.isFeatured && (
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-[#00F5FF]/90 text-[#0B0F19] border border-[#00F5FF] backdrop-blur-md flex items-center gap-1 shadow-md">
                      <Sparkles className="h-3 w-3 text-[#0B0F19]" />
                      <span>FEATURED</span>
                    </div>
                  )}

                  {/* In Development Badge */}
                  {project.inDevelopment && (
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/40 backdrop-blur-md flex items-center gap-1 shadow-md">
                      <Lock className="h-3 w-3" />
                      <span>IN DEVELOPMENT</span>
                    </div>
                  )}
                </div>

                {/* Card Content Stack */}
                <div className="px-6 pt-2 space-y-4">
                  
                  {/* Title */}
                  <h3 className="font-heading text-lg font-bold text-[#F8FAFC] tracking-tight group-hover:text-[#00F5FF] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
                    {project.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[9px] font-mono uppercase text-[#CBD5E1] font-semibold block">
                      HIGHLIGHTS
                    </span>
                    <ul className="space-y-1 text-xs text-[#CBD5E1] font-sans">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="text-[#00F5FF] font-mono text-[10px] leading-tight">•</span>
                          <span className="leading-tight">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Animated Technology Badges */}
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[9px] font-mono uppercase text-[#CBD5E1] font-semibold block">
                      TECHNOLOGIES
                    </span>
                    <div className="flex flex-wrap gap-1 text-[10px] font-mono">
                      {project.techStack.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.05 }}
                          className="px-2 py-0.5 rounded bg-[#0F172A] border border-cyan-500/20 text-[#CBD5E1] hover:text-[#00F5FF] hover:border-[#00F5FF]/40 font-medium transition-colors"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* GitHub Action Button Footer */}
              <div className="px-6 pb-6 pt-6 mt-4 border-t border-cyan-500/20 no-print">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 h-10 rounded-xl btn-primary-gradient text-xs font-mono uppercase tracking-wider shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
                    aria-label={`${project.title} GitHub Repository`}
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <div 
                    className="w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-[#0F172A]/50 border border-cyan-500/20 text-[#94A3B8] text-xs font-mono font-medium opacity-80 cursor-not-allowed select-none"
                    title="This repository is currently under active development"
                  >
                    <Lock className="h-3.5 w-3.5 text-amber-400" />
                    <span>In Development</span>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}
