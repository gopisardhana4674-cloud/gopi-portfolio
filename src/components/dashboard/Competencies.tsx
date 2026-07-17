"use client";

import { useState } from "react";
import { Cpu, Database, HardDrive, ShieldCheck, Terminal, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  level: "Expert" | "Proficient" | "Familiar";
  description: string;
}

interface SkillCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export default function Competencies() {
  const [activeCategory, setActiveCategory] = useState<string>("ai-ml");

  const categories: SkillCategory[] = [
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      icon: <Cpu className="h-4 w-4" />,
      skills: [
        { name: "PyTorch", level: "Expert", description: "Deep learning models, CNNs, RNNs, and custom tensor layers." },
        { name: "TensorFlow", level: "Proficient", description: "Model quantization and browser inference setups." },
        { name: "Scikit-Learn", level: "Expert", description: "Regression, clustering algorithms, and feature engineering." },
        { name: "NumPy & Pandas", level: "Expert", description: "Complex matrix manipulation and data frame pipelines." },
        { name: "HuggingFace", level: "Proficient", description: "Fine-tuning transformer models and NLP embeddings." },
        { name: "LLM Orchestration", level: "Proficient", description: "Prompt flow templates, context indexing, and agent logic." },
      ],
    },
    {
      id: "backend",
      title: "Backend & Full Stack",
      icon: <Database className="h-4 w-4" />,
      skills: [
        { name: "Python", level: "Expert", description: "Backend APIs, scientific computing, and system scripts." },
        { name: "TypeScript", level: "Expert", description: "Type-safe Next.js routing, React nodes, and backend contracts." },
        { name: "Go", level: "Proficient", description: "Concurrent log queues, web sockets, and system utilities." },
        { name: "FastAPI", level: "Expert", description: "Asynchronous REST endpoints, automated schemas, and middleware." },
        { name: "Next.js", level: "Expert", description: "RSC rendering layouts, dynamic routes, and middleware caching." },
        { name: "PostgreSQL", level: "Proficient", description: "Relational query optimization, indexes, and schema design." },
      ],
    },
    {
      id: "infrastructure",
      title: "Systems & Infrastructure",
      icon: <HardDrive className="h-4 w-4" />,
      skills: [
        { name: "Docker", level: "Proficient", description: "Multi-stage container builds, system images, and composition." },
        { name: "Kubernetes", level: "Familiar", description: "Local clustered service scaling and deployment descriptors." },
        { name: "Apache Kafka", level: "Proficient", description: "Distributed message event brokers and stream queues." },
        { name: "Redis Cache", level: "Expert", description: "Key-value cache storage, token sessions, and memory buffers." },
        { name: "Git", level: "Expert", description: "Branching strategies, conflict merge hooks, and clean histories." },
        { name: "Linux Bash", level: "Proficient", description: "Server deployment configuration and automation scripts." },
      ],
    },
  ];

  const currentCategory = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section id="competencies" className="py-20 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40">
      <div className="mb-12">
        <h2 className="text-3xl font-bold tracking-tight mb-2">Technical Competency Matrix</h2>
        <p className="text-muted-foreground text-sm max-w-xl">
          Core technologies categorized by engineering focus layers. Select filters to scan detailed qualifications.
        </p>
      </div>

      {/* Responsive Tab Bar Controls */}
      <div className="flex overflow-x-auto gap-2 pb-3 mb-8 border-b border-border/40 scrollbar-none no-print">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-all duration-150 border focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              activeCategory === category.id
                ? "bg-primary text-primary-foreground border-transparent shadow-sm"
                : "bg-secondary/20 hover:bg-secondary/50 border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {category.icon}
            <span>{category.title}</span>
          </button>
        ))}
      </div>

      {/* Grid Content Matrix */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {currentCategory.skills.map((skill) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.18 }}
              key={skill.name}
              className="group border border-border bg-card p-4 rounded-lg hover:border-primary/40 hover:shadow-sm focus-within:ring-2 focus-within:ring-primary focus-within:outline-none"
              tabIndex={0}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm font-mono">
                  {skill.name}
                </h3>
                <span
                  className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                    skill.level === "Expert"
                      ? "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/20"
                      : skill.level === "Proficient"
                      ? "bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border-indigo-500/20"
                      : "bg-zinc-500/10 text-zinc-500 border-zinc-500/20"
                  }`}
                >
                  {skill.level}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
