"use client";

import { useState, useEffect } from "react";
import { Cpu, Layers, ArrowUpRight, Github, Activity, Play, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  id: string;
  title: string;
  category: "AI/ML" | "Systems" | "Full Stack";
  icon: React.ReactNode;
  metrics: { label: string; value: string }[];
  description: string;
  whyBuilt: string;
  challenge: string;
  solution: string;
  results: string;
  keyLearnings: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  architectureNodes: string[];
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<string | null>(null);
  const [simulatingId, setSimulatingId] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const projectsData: Project[] = [
    {
      id: "semantic-search",
      title: "Academic Paper Semantic Search",
      category: "AI/ML",
      icon: <Cpu className="h-5 w-5 text-indigo-400" />,
      metrics: [
        { label: "Query Latency", value: "<150ms" },
        { label: "Retrieval Accuracy", value: "92% NDCG" },
      ],
      description: "Fast vector search engine designed to discover conceptual overlaps across 15,000+ deep learning papers.",
      whyBuilt: "Traditional department paper databases relied on strict keywords, failing to match related research that used different terminology (e.g. 'CNN' vs 'Convolutional Neural Network').",
      challenge: "Generating dense vector embeddings and querying them in real-time caused severe memory spikes and latency bottlenecks on low-spec hosting instances.",
      solution: "Exported the PyTorch SentenceTransformer model to optimized ONNX runtime weights, reducing inference memory footprint, and routed queries to a local Qdrant database instance.",
      results: "Cut vector search response latency to under 150ms while delivering conceptually accurate search results with a 92% retrieval score (NDCG@10).",
      keyLearnings: "Gained hands-on experience with vector indexing configurations, model quantization pipelines, and deploying high-performance APIs with FastAPI.",
      techStack: ["PyTorch", "ONNX Runtime", "Qdrant Vector DB", "FastAPI", "Python"],
      githubUrl: "https://github.com/gopisardhana/academic-semantic-search",
      architectureNodes: ["User Query", "ONNX Sentence Model", "Qdrant Vector Engine", "Ranked Output"],
    },
    {
      id: "dataset-crawling",
      title: "Distributed dataset crawling pipeline",
      category: "Systems",
      icon: <Layers className="h-5 w-5 text-emerald-400" />,
      metrics: [
        { label: "Crawl Throughput", value: "120 pgs/min" },
        { label: "Data Collected", value: "50 GB Text" },
      ],
      description: "Fault-tolerant web scraping pipeline designed to extract clean training corpora from developer manuals.",
      whyBuilt: "Acquiring domain-specific textual datasets for NLP experiments was highly manual and error-prone due to IP bans and website structural changes.",
      challenge: "Handling intermittent connection timeouts, crawler rate-limiting bans (HTTP 429), and page failures without dropping data mid-run.",
      solution: "Built a cluster of Scrapy workers coordinated by a Redis queue to manage request pooling, deduplication, and exponential backoff retries.",
      results: "Successfully compiled a clean 50GB textual dataset across multiple document repositories at a stable crawl speed of 120 pages/minute without IP blocks.",
      keyLearnings: "Developed a deep understanding of distributed connection pooling, asynchronous task scheduling, and structured log management inside Docker containers.",
      techStack: ["Go Ingester", "Python Scrapy", "Redis", "PostgreSQL", "Docker"],
      githubUrl: "https://github.com/gopisardhana/distributed-dataset-crawler",
      architectureNodes: ["Redis Scheduler", "Scrapy Crawl Nodes", "Go Data Parser", "Postgres Store"],
    },
  ];

  // Simulating query loop log generator
  useEffect(() => {
    if (!simulatingId) return;

    setLogs(["[sys] Initializing trace pipeline..."]);

    const simulationSteps =
      simulatingId === "semantic-search"
        ? [
            "[net] Latency check: 145ms response path.",
            "[model] Running ONNX quantized SentenceTransformer...",
            "[vector] Formulating dense query vector embeddings...",
            "[qdrant] Matching cosine similarity against paper store...",
            "[success] Query resolved. Returned 10 ranked papers (Status 200 OK).",
          ]
        : [
            "[sys] Binding crawler workers to Redis queue...",
            "[crawler] Worker #3 active on documentation stream...",
            "[redis] Checking duplicate filters for crawled offset...",
            "[database] Logging transaction entries to Postgres...",
            "[success] Pipeline operating at 120 pages/minute. 100% stable.",
          ];

    let stepIndex = 0;
    const logTimer = setInterval(() => {
      if (stepIndex < simulationSteps.length) {
        setLogs((prev) => [...prev, simulationSteps[stepIndex]]);
        stepIndex++;
      } else {
        clearInterval(logTimer);
      }
    }, 450);

    return () => clearInterval(logTimer);
  }, [simulatingId]);

  const handleSimulate = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSimulatingId(id);
  };

  return (
    <section id="projects" className="py-20 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Projects &amp; System Pipelines</h2>
          <p className="text-muted-foreground text-sm max-w-xl">
            Practical projects built to solve research challenges, demonstrating ML modeling, system scaling, and documentation crawling.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono bg-card border border-border px-3 py-1 rounded-md">
          <Activity className="h-3 w-3 text-accent animate-pulse" />
          <span>Click cards to inspect system workflows</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            onClick={() => {
              setActiveProject(activeProject === project.id ? null : project.id);
              if (activeProject === project.id) setSimulatingId(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveProject(activeProject === project.id ? null : project.id);
                if (activeProject === project.id) setSimulatingId(null);
              }
            }}
            tabIndex={0}
            role="button"
            aria-expanded={activeProject === project.id}
            className={`group cursor-pointer rounded-lg border p-6 bg-card transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              activeProject === project.id
                ? "border-primary ring-1 ring-primary shadow-glow"
                : "border-border hover:border-primary/50 hover:shadow-glow"
            }`}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.15 }}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-secondary/40 border border-border rounded-md group-hover:border-primary/40 transition-colors">
                  {project.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <span className="inline-block text-[10px] uppercase tracking-wider font-mono text-muted-foreground mt-0.5">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary/40 transition-colors"
                    aria-label="View GitHub Repository"
                    title="View GitHub Repository"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
            </div>

            {/* Metrics HUD Panels */}
            <div className="grid grid-cols-2 gap-3 mb-6 bg-secondary/25 border border-border/80 rounded-md p-3">
              {project.metrics.map((metric, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-tight">
                    {metric.label}
                  </span>
                  <span className="text-lg font-mono font-semibold text-emerald-500 dark:text-emerald-400">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Description Summary */}
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {project.description}
            </p>

            {/* Interactive Section Expand */}
            <AnimatePresence>
              {activeProject === project.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-t border-border/60 pt-4 mt-4 space-y-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-medium text-primary">Why I Built It:</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.whyBuilt}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-medium text-indigo-400">Challenge:</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.challenge}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-medium text-emerald-500">Solution:</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.solution}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-medium text-purple-400">Results:</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.results}</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-medium text-amber-500">Key Learning:</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{project.keyLearnings}</p>
                  </div>

                  {/* Flow pipeline nodes */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-medium text-muted-foreground">Data Pipeline Stream:</span>
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                      {project.architectureNodes.map((node, index) => (
                        <div key={index} className="flex items-center gap-1.5">
                          <span className="bg-secondary/60 border border-border px-2 py-0.5 rounded-md text-foreground">
                            {node}
                          </span>
                          {index < project.architectureNodes.length - 1 && (
                            <span className="text-muted-foreground">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Live Simulation Terminal Overlay */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-medium text-muted-foreground">Interactive Simulation Sandbox:</span>
                      <button
                        onClick={(e) => handleSimulate(e, project.id)}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-primary text-primary-foreground text-[10px] font-mono hover:opacity-90 active:scale-[0.97] transition-all no-print"
                      >
                        {simulatingId === project.id ? (
                          <>
                            <RefreshCw className="h-3 w-3 animate-spin" />
                            <span>Simulating...</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" />
                            <span>Run Ingest Trace</span>
                          </>
                        )}
                      </button>
                    </div>

                    {simulatingId === project.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-zinc-950 border border-border/80 rounded p-3 font-mono text-[10px] text-muted-foreground space-y-1 max-h-[120px] overflow-y-auto"
                      >
                        {logs.map((log, lIdx) => (
                          <div key={lIdx} className="leading-relaxed">
                            <span className="text-primary font-bold mr-1.5">&gt;</span>
                            <span className={log.includes("[success]") ? "text-emerald-400 font-semibold" : ""}>
                              {log}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Tech Tags Footer */}
            <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border/30">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted border border-border/80 text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
