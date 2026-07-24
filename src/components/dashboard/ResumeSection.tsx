"use client";

import { Eye, Download, Printer, FileText, CheckCircle2, ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface ResumeSectionProps {
  onPreview: () => void;
  pdfUrl?: string;
  fileName?: string;
}

export default function ResumeSection({
  onPreview,
  pdfUrl = "/resume/Gopi_Resume.pdf",
  fileName = "Gopi_Resume.pdf",
}: ResumeSectionProps) {
  const handlePrint = () => {
    const printWindow = window.open(pdfUrl, "_blank");
    if (printWindow) {
      printWindow.focus();
      printWindow.print();
    }
  };

  return (
    <section id="resume" className="py-24 px-6 md:px-12 max-w-6xl mx-auto border-b border-border/40 select-none bg-transparent">
      
      {/* Section Header */}
      <div className="mb-16">
        <span className="text-[10px] font-mono tracking-widest text-primary uppercase bg-primary/10 px-2.5 py-1 rounded border border-primary/20">
          CURRICULUM VITAE
        </span>
        <h2 className="text-3xl font-bold tracking-tight text-foreground mt-4">
          Official Resume &amp; Technical Portfolio
        </h2>
        <p className="text-muted-foreground text-sm max-w-xl mt-2 leading-relaxed">
          Inspect academic qualifications, internship records, software engineering projects, and system architecture skillsets.
        </p>
      </div>

      {/* Main Glassmorphism Card */}
      <div className="border border-white/10 bg-card/45 backdrop-blur-md rounded-xl p-6 md:p-8 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual Document Card Preview (7-cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-lg text-foreground font-mono">
                    Gopi Sardhana — Resume
                  </h3>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold uppercase flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    Verified
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 font-mono">
                  B.Tech AI &amp; Data Science • Full Stack &amp; AI Systems Engineer
                </p>
              </div>
            </div>

            {/* Document Metadata Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="border border-border/60 bg-card/30 p-3 rounded-lg">
                <span className="text-[9px] font-mono text-zinc-400 uppercase block">FORMAT</span>
                <span className="text-xs font-mono font-semibold text-foreground">PDF Document</span>
              </div>
              <div className="border border-border/60 bg-card/30 p-3 rounded-lg">
                <span className="text-[9px] font-mono text-zinc-400 uppercase block">FILE SIZE</span>
                <span className="text-xs font-mono font-semibold text-emerald-400">105 KB</span>
              </div>
              <div className="border border-border/60 bg-card/30 p-3 rounded-lg col-span-2 sm:col-span-1">
                <span className="text-[9px] font-mono text-zinc-400 uppercase block">LAST REVISED</span>
                <span className="text-xs font-mono font-semibold text-foreground">July 2026</span>
              </div>
            </div>

            {/* Key Skill Highlights */}
            <div className="space-y-2 pt-2 border-t border-border/40">
              <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider block">
                CORE TECHNICAL COMPETENCIES
              </span>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                {["Python", "FastAPI", "C++", "Java", "PyTorch", "ONNX", "Next.js", "PostgreSQL", "Redis", "Docker"].map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded bg-secondary/50 border border-border text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Actions Control Panel (5-cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 lg:border-l lg:border-border/40 lg:pl-8 no-print">
            
            <div className="space-y-1 mb-2">
              <h4 className="text-xs font-mono font-medium text-foreground uppercase tracking-wider">
                DOCUMENT ACTIONS
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Choose an action below to preview interactively, download, or print.
              </p>
            </div>

            {/* Preview Button */}
            <button
              onClick={onPreview}
              className="w-full flex items-center justify-center gap-2 h-11 rounded-lg bg-primary text-primary-foreground font-mono text-xs uppercase tracking-wider font-semibold hover:opacity-90 active:scale-[0.99] transition-all shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Eye className="h-4 w-4" />
              <span>Preview Interactive PDF</span>
            </button>

            {/* Download Button */}
            <a
              href={pdfUrl}
              download={fileName}
              className="w-full flex items-center justify-center gap-2 h-11 rounded-lg bg-secondary/60 border border-border/80 text-foreground hover:bg-secondary/90 font-mono text-xs uppercase tracking-wider font-medium active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Download className="h-4 w-4 text-emerald-400" />
              <span>Download PDF File</span>
            </a>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="w-full flex items-center justify-center gap-2 h-11 rounded-lg border border-border/60 bg-card/40 hover:bg-secondary/40 text-muted-foreground hover:text-foreground font-mono text-xs uppercase tracking-wider font-medium active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Printer className="h-4 w-4" />
              <span>Print Document</span>
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}
