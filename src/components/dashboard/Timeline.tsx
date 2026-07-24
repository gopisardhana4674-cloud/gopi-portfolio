"use client";

import { GraduationCap, Briefcase, Calendar, Cpu, ArrowUpRight, CheckCircle2, Milestone, Hourglass } from "lucide-react";
import { motion } from "framer-motion";

interface JourneyNode {
  id: string;
  stage: string;
  title: string;
  category: "Origin" | "Milestone" | "Active" | "Roadmap";
  details: string;
  achievement?: string;
  icon: React.ReactNode;
}

export default function Timeline() {
  const journeyNodes: JourneyNode[] = [
    {
      id: "foundation",
      stage: "1. The Origin (2024)",
      title: "Academic Inception & Algorithms",
      category: "Origin",
      details: "Enrolled in B.Tech AI & Data Science at GGSIPU. Studied linear algebra, relational schemas, and data structures from first principles. Achieved 9.1 GPA.",
      achievement: "GPA: 9.1 / 10",
      icon: <GraduationCap className="h-4 w-4" />,
    },
    {
      id: "crawler-built",
      stage: "2. Ingestion Scale (Q1 2025)",
      title: "Distributed dataset crawling pipeline",
      category: "Milestone",
      details: "Constructed asynchronous crawler networks using Scrapy and Redis. Coordinated distributed connection pools to scrap 50GB text corpora.",
      achievement: "Ingested: 50 GB Data",
      icon: <Cpu className="h-4 w-4 text-emerald-400" />,
    },
    {
      id: "search-built",
      stage: "3. ML Optimization (Q2 2025)",
      title: "Academic Paper Semantic Search",
      category: "Milestone",
      details: "Quantized PyTorch transformers models into int8 ONNX weights. Managed memory bottlenecks to deliver similarity query times under 150ms.",
      achievement: "Latency: <150ms",
      icon: <Cpu className="h-4 w-4 text-indigo-400" />,
    },
    {
      id: "bytelabs-intern",
      stage: "4. Practical Ingress (Q3 2025)",
      title: "Backend Developer Intern at ByteLabs",
      category: "Milestone",
      details: "Coordinated FastAPI routes with Pydantic payload boundaries. Optimizing database PostgreSQL query plans to cut staging latency by 22%.",
      achievement: "Query Speed: +22%",
      icon: <Briefcase className="h-4 w-4 text-amber-400" />,
    },
    {
      id: "current-standing",
      stage: "5. Active Standing (Present)",
      title: "Systems Engineer & Tool Builder",
      category: "Active",
      details: "Building public sandbox platforms, testing Next.js compilers, and preparing for high-impact backend engineering internship roles.",
      achievement: "Status: Ready to Ingest",
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
    },
    {
      id: "future-target",
      stage: "6. Future Roadmap (2027+)",
      title: "Distributed Infrastructure Architect",
      category: "Roadmap",
      details: "Targeting large-scale concurrent backend architectures, custom database indexing libraries, and model runtime serving infrastructures.",
      achievement: "Goal: High Scale",
      icon: <Hourglass className="h-4 w-4 text-zinc-500" />,
    },
  ];

  const stats = [
    { label: "Cumulative GPA", value: "9.1/10" },
    { label: "Query Latency Cut", value: "22%" },
    { label: "Data Ingest Scale", value: "50 GB" },
  ];

  return (
    <section id="timeline" className="py-24 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40 select-none bg-transparent">
      
      {/* Header */}
      <div className="mb-16">
        <span className="text-[10px] font-mono tracking-widest text-primary uppercase bg-primary/10 px-2.5 py-1 rounded border border-primary/20">
          DEVELOPER PATH
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-foreground mt-4">
          The Engineering Growth Journey
        </h2>
        <p className="text-muted-foreground text-sm max-w-xl mt-2 leading-relaxed">
          Tracing milestones from algorithmic foundations to low-latency pipelines and future systems roadmap targets.
        </p>
      </div>

      {/* Grid Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Growth story details & metrics (5 columns) */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Growth Philosophy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              I view software development as a process of continuous system optimization. Every project is an opportunity to tackle structural bottlenecks, improve data ingestion speeds, and design cleaner interfaces.
            </p>
          </div>

          <div className="border border-border/80 bg-card/45 p-5 rounded-lg space-y-2.5">
            <h4 className="text-xs font-mono font-medium text-foreground uppercase tracking-widest">Learning Philosophy</h4>
            <blockquote className="text-xs text-muted-foreground italic leading-relaxed border-l-2 border-primary/40 pl-3">
              &ldquo;Break compiler checks to map boundary limits, profile system execution latency before optimizing loops, and read raw specification RFCs before documentation.&rdquo;
            </blockquote>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="border border-border/60 bg-card/20 p-3 rounded text-center">
                <p className="text-lg sm:text-xl font-bold font-mono tracking-tight text-foreground">{stat.value}</p>
                <p className="text-[9px] font-mono text-zinc-500 uppercase mt-1 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Visual Journey Thread Map (7 columns) */}
        <div className="lg:col-span-7 relative pl-6 sm:pl-8 ml-2 sm:ml-4">
          
          {/* Animated Connecting Thread Line */}
          <div className="absolute left-1.5 sm:left-3.5 top-2 bottom-2 w-px bg-border/80 no-print overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-primary via-accent to-transparent h-full origin-top"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          {/* Journey Node loop */}
          <div className="space-y-8">
            {journeyNodes.map((node, index) => {
              const isActive = node.category === "Active";
              const isRoadmap = node.category === "Roadmap";
              
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, x: -15, filter: "blur(3px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`relative p-4 rounded-lg border transition-all duration-200 focus-visible:ring-1 focus-visible:ring-primary focus-visible:outline-none ${
                    isActive 
                      ? "bg-primary/5 border-primary/40 shadow-glow" 
                      : isRoadmap 
                      ? "bg-transparent border-dashed border-border/60 opacity-60" 
                      : "bg-card/30 border-border/60 hover:border-primary/20 hover:bg-card/50"
                  }`}
                  tabIndex={0}
                >
                  {/* Outer indicator circle */}
                  <span className={`absolute -left-[30px] sm:-left-[38px] top-[18px] flex h-4 w-4 items-center justify-center rounded-full bg-background border transition-all shadow-sm ${
                    isActive 
                      ? "border-primary scale-110 ring-2 ring-primary/20" 
                      : "border-border"
                  }`}>
                    {/* Inner glowing dot */}
                    <span className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive 
                        ? "bg-primary animate-pulse" 
                        : isRoadmap 
                        ? "bg-zinc-600" 
                        : "bg-zinc-400"
                    }`} />
                  </span>

                  {/* Header text info */}
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">
                        {node.stage}
                      </span>
                      {node.achievement && (
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded border font-semibold ${
                          isActive 
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                            : isRoadmap 
                            ? "bg-zinc-500/5 text-zinc-500 border-zinc-500/10" 
                            : "bg-primary/10 text-primary border-primary/20"
                        }`}>
                          {node.achievement}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-base font-semibold text-foreground flex items-center gap-2 mt-1">
                      {node.icon}
                      <span>{node.title}</span>
                    </h4>

                    <p className="text-xs text-muted-foreground leading-relaxed mt-1 select-text">
                      {node.details}
                    </p>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
