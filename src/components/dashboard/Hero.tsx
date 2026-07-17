"use client";

import { useEffect, useState } from "react";
import { FileText, Mail, Github, Linkedin, MapPin, Calendar, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const emailAddress = "gopisardhana@gmail.com"; // Placed dynamically in specs

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative flex flex-col justify-center min-h-[85vh] py-16 px-6 overflow-hidden md:px-12 max-w-6xl mx-auto border-b border-border/40">
      {/* Decorative Interactive Radial Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-20 dark:opacity-30">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[100px] animate-pulse-slow" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Floating Status HUD Nav Pill */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full gap-4 mb-12 no-print">
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-card border border-border text-sm font-mono tracking-tight shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-muted-foreground">
            Available for <span className="text-foreground font-medium">Winter 2026 / Summer 2027</span> Internships
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd>
          <span className="hidden sm:inline-block">/</span>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3 w-3" />
            <span>New Delhi, India</span>
          </div>
        </div>
      </div>

      {/* Main Text Presentation Area */}
      <div className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Gopi Sardhana
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2 className="text-xl md:text-3xl font-medium text-muted-foreground mb-8 leading-relaxed">
            AI Engineer &amp; Full Stack Developer.
            <span className="block text-base md:text-lg font-normal text-muted-foreground/80 mt-2 font-mono">
              3rd Year B.Tech Student in Artificial Intelligence &amp; Data Science.
            </span>
          </h2>
        </motion.div>

        {/* Primary Call-to-Actions (CTAs) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center gap-4 no-print"
        >
          <a
            href="/assets/resume.pdf"
            download
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all shadow-md"
          >
            <FileText className="h-4 w-4" />
            <span>Download Resume</span>
          </a>

          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-md bg-secondary/40 border border-border text-foreground font-medium text-sm hover:bg-secondary/80 active:scale-[0.98] transition-all shadow-sm"
          >
            <Mail className="h-4 w-4" />
            <span>{copied ? "Copied!" : "Copy Email"}</span>
          </button>

          <div className="flex items-center gap-2 ml-2 border-l border-border/80 pl-4 py-1.5">
            <a
              href="https://github.com/gopisardhana"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary/40 transition-colors"
              aria-label="GitHub profile link"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/gopisardhana"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary/40 transition-colors"
              aria-label="LinkedIn profile link"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Print Only Resume Layout Block */}
      <div className="hidden print-only border border-black p-8 rounded-lg mt-8 font-serif">
        <h1 className="text-3xl font-bold uppercase mb-2">Gopi Sardhana</h1>
        <p className="text-sm font-mono text-gray-600 mb-4">
          gopisardhana@gmail.com | New Delhi, India | B.Tech AI &amp; Data Science (2027)
        </p>
        <p className="leading-relaxed text-sm">
          High-agency AI Engineer and Full Stack Developer. Specializing in machine learning systems integration,
          data analysis pipeline workflows, and high-performance React architectures.
        </p>
      </div>
    </section>
  );
}
