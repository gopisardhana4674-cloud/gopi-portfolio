"use client";

import { useState, useEffect } from "react";
import { FileText, Eye, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingResumeProps {
  onPreview: () => void;
  pdfUrl?: string;
  fileName?: string;
}

export default function FloatingResume({
  onPreview,
  pdfUrl = "/resume/Gopi_Resume.pdf",
  fileName = "Gopi_Resume.pdf",
}: FloatingResumeProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating shortcut once user scrolls past 350px
      if (window.scrollY > 350) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-1.5 p-1 bg-[#050816]/80 backdrop-blur-md border border-white/15 rounded-full shadow-[0_0_24px_rgba(0,0,0,0.5)] no-print"
        >
          {/* Main Action Trigger: Open Modal */}
          <button
            onClick={onPreview}
            className="flex items-center gap-2 px-3.5 h-9 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-xs font-mono font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary cursor-pointer"
            aria-label="Preview Resume Modal"
            title="Preview Resume PDF"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
            <Eye className="h-3 w-3 opacity-70" />
          </button>

          {/* Quick Download Anchor */}
          <a
            href={pdfUrl}
            download={fileName}
            className="flex items-center justify-center h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            aria-label="Quick Download Resume PDF"
            title="Quick Download Resume PDF"
          >
            <Download className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
