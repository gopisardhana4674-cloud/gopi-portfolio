"use client";

import { useState } from "react";
import { 
  Code2, 
  Layout, 
  Database, 
  Wrench, 
  Terminal, 
  BookOpen,
  Library
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

export default function Competencies() {
  const [activeCategory, setActiveCategory] = useState<string>("languages");

  // Staggered reveal animation variants
  const gridVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 12, filter: "blur(3px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  // Exact skills from latest resume
  const categories: SkillCategory[] = [
    {
      id: "languages",
      title: "Programming Languages",
      icon: <Code2 className="h-4 w-4" />,
      skills: ["Python", "Java", "JavaScript", "C", "C++", "HTML", "CSS"],
    },
    {
      id: "frameworks",
      title: "Frameworks & Technologies",
      icon: <Layout className="h-4 w-4" />,
      skills: [
        "React.js",
        "Node.js",
        "Express.js",
        "NestJS",
        "Tauri",
        "REST APIs",
        "WebSockets",
      ],
    },
    {
      id: "databases",
      title: "Databases",
      icon: <Database className="h-4 w-4" />,
      skills: ["MongoDB", "PostgreSQL", "SQL"],
    },
    {
      id: "tools",
      title: "Developer Tools",
      icon: <Wrench className="h-4 w-4" />,
      skills: ["Git", "GitHub", "VS Code"],
    },
    {
      id: "libraries",
      title: "Libraries",
      icon: <Library className="h-4 w-4" />,
      skills: ["Pandas", "NumPy"],
    },
    {
      id: "concepts",
      title: "Core Concepts",
      icon: <BookOpen className="h-4 w-4" />,
      skills: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
    },
  ];

  const currentCategory = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section id="competencies" className="py-24 px-6 md:px-12 max-w-6xl mx-auto border-b border-cyan-500/20 select-none bg-transparent">
      
      {/* Section Header */}
      <div className="mb-16">
        <span className="text-[10px] font-mono tracking-widest text-[#00F5FF] uppercase bg-[#00F5FF]/10 px-2.5 py-1 rounded-md border border-cyan-500/30">
          TECHNICAL SKILLS
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight heading-gradient mt-4">
          Technical Skills
        </h2>
        <p className="text-[#94A3B8] text-sm max-w-xl mt-2 leading-relaxed font-sans">
          Comprehensive technical skill set verified by project implementations, coursework, and practical experience.
        </p>
      </div>

      {/* Grid Matrix Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Category Tabs (4 Columns) */}
        <nav className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1 pb-3 lg:pb-0 border-b lg:border-b-0 border-cyan-500/20 no-print scrollbar-none">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-200 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF] ${
                  isActive
                    ? "bg-[#00F5FF]/10 border-[#00F5FF]/40 text-[#00F5FF] shadow-[0_0_15px_rgba(0,245,255,0.15)]"
                    : "border-transparent text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#0F172A]/50"
                }`}
              >
                <div className="flex items-center gap-3 text-xs font-mono font-medium">
                  {category.icon}
                  <span>{category.title}</span>
                </div>
                {isActive && (
                  <span className="hidden lg:block h-1.5 w-1.5 rounded-full bg-[#00F5FF] shadow-[0_0_8px_#00F5FF]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Column Skills Display Cards (8 Columns) */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {currentCategory.skills.map((skillName) => (
                <motion.div
                  key={skillName}
                  variants={cardVariants}
                  whileHover={{ y: -2 }}
                  className="card-dark p-4 rounded-xl flex items-center justify-between gap-3 shadow-sm hover:border-[#00F5FF]/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#0F172A] border border-cyan-500/20 text-[#00F5FF]">
                      <Terminal className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#F8FAFC]">
                      {skillName}
                    </span>
                  </div>

                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/30">
                    Verified
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </section>
  );
}
