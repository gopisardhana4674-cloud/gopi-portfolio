"use client";

import { GraduationCap, Briefcase, Calendar } from "lucide-react";
import { motion } from "framer-motion";

interface TimelineItem {
  id: string;
  type: "academic" | "work";
  date: string;
  title: string;
  institution: string;
  details: string[];
  metrics?: string;
}

export default function Timeline() {
  const timelineData: TimelineItem[] = [
    {
      id: "edu-btech",
      type: "academic",
      date: "2024 - Present",
      title: "B.Tech in Artificial Intelligence & Data Science",
      institution: "Guru Gobind Singh Indraprastha University",
      details: [
        "Core Coursework: Machine Learning Algorithms, Deep Neural Architectures, Database Management Systems, Data Structures & Algorithms.",
        "Practical Foundations: Specialized studies in statistical analysis, linear algebra for ML, and relational database schema design.",
        "University Builder Community: Active participant in developer hackathons and coding club system designs.",
      ],
      metrics: "GPA: 9.1 / 10",
    },
    {
      id: "work-intern",
      type: "work",
      date: "June - August 2025",
      title: "Backend Developer Intern",
      institution: "ByteLabs Technologies (Web & Data Startup)",
      details: [
        "Collaborated in constructing asynchronous REST API endpoints using FastAPI and Python backend modules.",
        "Wrote structured Pydantic schemas for data validation pipelines, ensuring payload integrity across server services.",
        "Optimized relational PostgreSQL indexes, lowering query response latency for client dashboard summaries.",
      ],
      metrics: "Query Latency: -22%",
    },
  ];

  return (
    <section id="timeline" className="py-20 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40">
      <div className="mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Experience &amp; Academic Timeline</h2>
        <p className="text-muted-foreground text-sm max-w-xl">
          A chronologically mapped record of academic achievements, university projects, and practical backend software development experiences.
        </p>
      </div>

      <div className="relative pl-6 sm:pl-8 border-l border-border/80 ml-2 sm:ml-4 space-y-12">
        {timelineData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative group focus-within:ring-2 focus-within:ring-primary focus-within:outline-none rounded-lg p-2 -m-2"
            tabIndex={0}
          >
            {/* Timeline Circle Indicator Badge */}
            <span className="absolute -left-[31px] sm:-left-[39px] top-3.5 flex h-4 w-4 items-center justify-center rounded-full bg-background border border-border group-hover:border-primary group-hover:scale-110 transition-all shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground group-hover:bg-primary transition-colors"></span>
            </span>

            {/* Layout Columns */}
            <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 items-start">
              {/* Left Column: Date & Meta Info */}
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-mono font-medium text-primary flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{item.date}</span>
                </span>
                {item.metrics && (
                  <span className="inline-flex self-start text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 dark:text-emerald-400 font-semibold uppercase">
                    {item.metrics}
                  </span>
                )}
              </div>

              {/* Right Column: Title & Specific Bullet Details */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                    {item.type === "academic" ? (
                      <GraduationCap className="h-4.5 w-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    ) : (
                      <Briefcase className="h-4.5 w-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    )}
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground/80 mt-1">
                    {item.institution}
                  </p>
                </div>

                <ul className="space-y-2 list-disc pl-4 text-sm text-muted-foreground leading-relaxed">
                  {item.details.map((detail, dIndex) => (
                    <li key={dIndex}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
