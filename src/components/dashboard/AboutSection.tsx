"use client";

import Image from "next/image";
import { 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Cpu, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  Compass, 
  Terminal,
  Brain,
  Rocket,
  Award
} from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function AboutSection() {
  // Staggered reveal coordinates
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Quick statistics supported strictly by resume metrics
  const quickStats = [
    { label: "B.Tech CSE (AI & DS)", value: "CGPA 8.46", sub: "Vishnu Inst. of Tech." },
    { label: "Diploma Computer Eng.", value: "94.4%", sub: "A.A.N.M. & V.V.R.S.R Poly." },
    { label: "Industrial Training", value: "A+ Grade", sub: "GroIndia / GJ Solutions" },
    { label: "Technical Focus", value: "Generative AI", sub: "Full-Stack & AI Apps" },
    { label: "Target Roles", value: "SE / AI Intern", sub: "Software Engineering" },
  ];

  // Education Details
  const educationList = [
    {
      institution: "Vishnu Institute of Technology",
      degree: "B.Tech CSE (Artificial Intelligence & Data Science)",
      metricLabel: "CGPA",
      score: "8.46",
      status: "Undergraduate",
      icon: <GraduationCap className="h-4 w-4 text-[#00F5FF]" />,
    },
    {
      institution: "A.A.N.M. & V.V.R.S.R Polytechnic",
      degree: "Diploma in Computer Engineering",
      metricLabel: "Percentage",
      score: "94.4%",
      status: "Completed",
      icon: <GraduationCap className="h-4 w-4 text-[#3B82F6]" />,
    },
  ];

  // Experience Details
  const experienceList = [
    {
      role: "Industrial Training Intern",
      company: "GroIndia Pvt. Ltd.",
      period: "May 2024 – Nov 2024",
      highlights: [
        "Six-month Industrial Training completed with an A+ Grade distinction.",
        "Executed software development project work for GJ Solutions Pvt. Ltd.",
        "Demonstrated practical software development, problem solving, and team collaboration capabilities.",
      ],
      icon: <Briefcase className="h-4 w-4 text-[#00F5FF]" />,
      grade: "A+ Grade",
    },
  ];

  // Core Technical Focus Areas
  const focusAreas = [
    "Artificial Intelligence & Data Science",
    "Generative AI",
    "Full-Stack Development",
    "AI-Powered Applications",
    "Software Development",
    "Systems Engineering",
  ];

  return (
    <section 
      id="about" 
      className="py-24 px-6 md:px-12 max-w-6xl mx-auto border-b border-cyan-500/20 select-none bg-transparent"
      aria-label="About Gopi Sardhana"
    >
      
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <span className="text-[10px] font-mono tracking-widest text-[#00F5FF] uppercase bg-[#00F5FF]/10 px-2.5 py-1 rounded-md border border-cyan-500/30">
          ABOUT ME
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight heading-gradient mt-4">
          Software Engineer &amp; AI Developer
        </h2>
        <p className="text-[#94A3B8] text-sm max-w-xl mt-2 leading-relaxed font-sans">
          Artificial Intelligence &amp; Data Science undergraduate at Vishnu Institute of Technology with a strong technical background in Generative AI, Full-Stack Development, and software engineering.
        </p>
      </motion.div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Portrait with Slow-Moving RGB Border & Quick Statistics */}
        <div className="lg:col-span-5 flex flex-col gap-6 order-1">
          
          {/* Portrait Container with Slow-Moving RGB Gradient Border */}
          <div className="relative flex justify-center">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#00F5FF]/20 via-[#3B82F6]/20 to-[#8B5CF6]/20 rounded-3xl blur-2xl opacity-70 -z-10" />
            
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 8,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl rgb-gradient-border shadow-[0_0_40px_rgba(0,245,255,0.2)] bg-[#0B0F19] w-full max-w-[320px] aspect-square"
            >
              <Image
                src="/assets/gopi_portrait.jpg"
                alt="Gopi Sardhana — Professional Portrait"
                fill
                priority
                sizes="(max-width: 640px) 280px, 320px"
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Quick Statistics Grid */}
          <div className="space-y-3 pt-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#CBD5E1]">
              KEY METRICS
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {quickStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  whileHover={{ y: -2 }}
                  className="card-dark p-3.5 space-y-1"
                >
                  <span className="text-[10px] font-mono text-[#94A3B8] block truncate">
                    {stat.label}
                  </span>
                  <div className="text-xs font-mono font-bold text-[#F8FAFC]">
                    {stat.value}
                  </div>
                  <span className="text-[9px] font-mono text-[#00F5FF] block truncate">
                    {stat.sub}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Profile Narrative, Experience, Education & Focus (7 Columns) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="lg:col-span-7 flex flex-col gap-10 order-2"
        >
          
          {/* Professional Recruiter-Focused Narrative */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#00F5FF]">
              // PROFILE SUMMARY
            </h3>
            <div className="space-y-3 text-sm text-[#CBD5E1] leading-relaxed font-sans">
              <p>
                I am an Artificial Intelligence &amp; Data Science undergraduate student at Vishnu Institute of Technology (CGPA 8.46) with a 94.4% diploma foundation in Computer Engineering from A.A.N.M. &amp; V.V.R.S.R Polytechnic.
              </p>
              <p>
                My engineering focus centers on Generative AI, Full-Stack Development, AI-powered applications, and Software Development. Having completed a 6-month Industrial Training internship at GroIndia Pvt. Ltd. with an A+ Grade for project work with GJ Solutions Pvt. Ltd., I bring hands-on software development experience, algorithmic problem-solving capabilities, and strong team collaboration skills.
              </p>
              <p>
                I am actively seeking Software Engineering and AI internship opportunities where I can apply technical skills and build impactful software solutions.
              </p>
            </div>
          </motion.div>

          {/* Experience Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#00F5FF] flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              <span>// EXPERIENCE</span>
            </h3>
            
            <div className="space-y-4">
              {experienceList.map((exp) => (
                <div key={exp.role} className="card-dark p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 pb-3">
                    <div>
                      <h4 className="text-sm font-heading font-bold text-[#F8FAFC]">
                        {exp.role}
                      </h4>
                      <span className="text-xs font-mono text-[#94A3B8]">
                        {exp.company}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#00F5FF]/10 border border-[#00F5FF]/30 text-[#00F5FF] font-bold block">
                        {exp.grade}
                      </span>
                      <span className="text-[10px] font-mono text-[#94A3B8] mt-1 block">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-[#CBD5E1] font-sans">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#00F5FF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#00F5FF] flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              <span>// EDUCATION</span>
            </h3>
            
            <div className="grid grid-cols-1 gap-3">
              {educationList.map((edu) => (
                <div key={edu.degree} className="card-dark p-4 space-y-2 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-heading font-bold text-[#F8FAFC]">
                      {edu.institution}
                    </h4>
                    <p className="text-[11px] font-mono text-[#94A3B8]">
                      {edu.degree}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#00F5FF]/10 border border-[#00F5FF]/30 text-[#00F5FF] block">
                      {edu.metricLabel}: {edu.score}
                    </span>
                    <span className="text-[9px] font-mono text-[#94A3B8] mt-1 block">
                      {edu.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Core Technical Focus Areas */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#00F5FF]">
              // TECHNICAL FOCUS &amp; INTERESTS
            </h3>
            
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((badge, bIdx) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: bIdx * 0.03, duration: 0.3 }}
                  whileHover={{ scale: 1.05, y: -1 }}
                  className="px-3.5 py-1.5 rounded-full border border-cyan-500/20 bg-[#0F172A]/70 backdrop-blur-md text-xs font-mono text-[#CBD5E1] hover:text-[#00F5FF] hover:border-[#00F5FF]/40 hover:bg-[#00F5FF]/10 transition-all cursor-default"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
