"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, FileText, Download, Eye } from "lucide-react";
import { motion, useMotionValue, useMotionTemplate, Variants } from "framer-motion";

interface HeroProps {
  onPreviewResume?: () => void;
}

// Custom Magnetic Button Wrapper to implement premium micro-motion cursor-attract triggers
function MagneticButton({
  children,
  className,
  onClick,
  href,
  download,
  target,
  rel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
}) {
  const buttonRef = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Pull coordinates slightly (30% coefficient)
    x.set((clientX - centerX) * 0.3);
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const buttonProps = {
    ref: buttonRef,
    className: className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: { x, y, willChange: "transform" },
    onClick: onClick,
  };

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={rel}
        {...(buttonProps as any)}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type="button" {...(buttonProps as any)}>
      {children}
    </motion.button>
  );
}

export default function Hero({ onPreviewResume }: HeroProps = {}) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("gopisardhana4674@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Staggered reveal parent coordinates
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Blur Reveal animation variant
  const blurRevealVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center items-center min-h-[92vh] lg:h-screen w-full px-6 py-20 lg:py-0 overflow-hidden bg-transparent border-b border-border/40 select-none"
    >
      
      {/* Centered Content Stack */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center gap-6 z-10"
      >
        {/* Headline Name */}
        <motion.h1
          variants={blurRevealVariants}
          className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none heading-gradient py-1.5 select-text"
        >
          GOPI SARDHANA
        </motion.h1>

        {/* Professional Title */}
        <motion.h2
          variants={blurRevealVariants}
          className="text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-[#CBD5E1] leading-normal max-w-3xl font-sans"
        >
          B.Tech CSE (Artificial Intelligence &amp; Data Science) | Software Developer | Generative AI Enthusiast | Full-Stack Developer
        </motion.h2>

        {/* Tagline */}
        <motion.p
          variants={blurRevealVariants}
          className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-xl select-text"
        >
          Building intelligent software, data-driven applications, and modern web experiences that solve real-world problems.
        </motion.p>

        {/* Buttons Group */}
        <motion.div
          variants={blurRevealVariants}
          className="flex flex-wrap justify-center items-center gap-3 mt-2 no-print"
        >
          <MagneticButton
            onClick={handleScrollToProjects}
            className="inline-flex items-center justify-center px-6 h-11 rounded-xl btn-primary-gradient text-xs uppercase tracking-wider shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
          >
            View Projects
          </MagneticButton>

          <MagneticButton
            href="/Gopi_Sardhana_Resume.pdf"
            download="Gopi_Sardhana_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-[#0F172A]/80 border border-cyan-500/30 text-[#F8FAFC] font-medium text-xs uppercase tracking-wider hover:border-[#00F5FF] hover:text-[#00F5FF] hover:shadow-[0_0_20px_rgba(0,245,255,0.3)] active:scale-[0.98] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
          >
            <Download className="h-4 w-4 text-[#00F5FF]" />
            <span>Download Resume</span>
          </MagneticButton>

          <MagneticButton
            href="/Gopi_Sardhana_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-[#0F172A]/40 border border-cyan-500/20 text-[#CBD5E1] hover:text-[#00F5FF] hover:border-[#00F5FF] hover:bg-[#0F172A]/80 hover:shadow-[0_0_20px_rgba(0,245,255,0.2)] font-medium text-xs uppercase tracking-wider active:scale-[0.98] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
          >
            <Eye className="h-4 w-4 text-[#3B82F6]" />
            <span>View Resume</span>
          </MagneticButton>
        </motion.div>

        {/* Social Links Row */}
        <motion.div
          variants={blurRevealVariants}
          className="flex items-center justify-center gap-4 mt-2 no-print border-t border-cyan-500/20 pt-5 w-full max-w-md"
        >
          <a
            href="https://github.com/gopisardhana4674-cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#CBD5E1] hover:text-[#00F5FF] rounded-lg hover:bg-cyan-500/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
            aria-label="GitHub Profile Link"
          >
            <Github className="h-4.5 w-4.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/gopi-sardhana"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-[#CBD5E1] hover:text-[#00F5FF] rounded-lg hover:bg-cyan-500/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
            aria-label="LinkedIn Profile Link"
          >
            <Linkedin className="h-4.5 w-4.5" />
          </a>
          <button
            onClick={handleCopyEmail}
            className="p-2 text-[#CBD5E1] hover:text-[#00F5FF] rounded-lg hover:bg-cyan-500/10 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F5FF]"
            aria-label="Copy Email to Clipboard"
          >
            <Mail className="h-4.5 w-4.5" />
            {copied && <span className="text-[10px] font-mono ml-1.5 text-[#00F5FF]">Copied!</span>}
          </button>
        </motion.div>

      </motion.div>

      {/* Elegant scroll indicator at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 no-print"
      >
        <span className="text-[8px] font-mono tracking-widest text-zinc-500 uppercase">Scroll</span>
        <div className="h-6 w-4 rounded-full border border-border/80 flex justify-center p-0.5">
          <motion.div
            className="h-1 w-1 rounded-full bg-zinc-400"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

    </section>
  );
}
