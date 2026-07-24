"use client";

import { useState, useEffect, useRef } from "react";
import { 
  X, 
  Download, 
  Printer, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Minimize2, 
  FileText,
  RotateCcw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl?: string;
  fileName?: string;
}

export default function ResumeModal({
  isOpen,
  onClose,
  pdfUrl = "/resume/Gopi_Resume.pdf",
  fileName = "Gopi_Resume.pdf",
}: ResumeModalProps) {
  const [zoom, setZoom] = useState<number>(100);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Close on Escape key & Lock Scroll
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Handle Fullscreen Toggle
  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Handle Print
  const handlePrint = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.focus();
        iframeRef.current.contentWindow.print();
        return;
      } catch (e) {
        // Fallback for cross-origin or restricted print
      }
    }
    // Fallback: open print window directly
    const printWindow = window.open(pdfUrl, "_blank");
    if (printWindow) {
      printWindow.focus();
      printWindow.print();
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 15, 160));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 15, 75));
  const handleResetZoom = () => setZoom(100);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 no-print">
        
        {/* Backdrop Blur Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#050816]/85 backdrop-blur-md"
        />

        {/* Main Modal Window */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Viewer"
          className={`relative w-full max-w-5xl bg-zinc-950 border border-white/10 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-10 ${
            isFullscreen ? "h-screen max-w-none rounded-none border-none" : "h-[88vh]"
          }`}
        >
          
          {/* Header Controls Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#050816]/90 border-b border-white/10 shrink-0">
            
            {/* Title & Document Badge */}
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded bg-primary/10 border border-primary/20 text-primary">
                <FileText className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-mono font-semibold text-foreground tracking-tight">
                  {fileName}
                </span>
                <span className="text-[9px] font-mono text-zinc-400">
                  Official PDF • Verified Copy
                </span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              
              {/* Zoom controls */}
              <div className="hidden sm:flex items-center bg-secondary/30 border border-border/60 rounded px-1 text-xs font-mono text-zinc-300">
                <button
                  onClick={handleZoomOut}
                  disabled={zoom <= 75}
                  className="p-1.5 hover:text-white disabled:opacity-30 transition-colors focus-visible:outline-none"
                  aria-label="Zoom Out"
                  title="Zoom Out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="px-2 text-[10px] w-12 text-center font-medium">{zoom}%</span>
                <button
                  onClick={handleZoomIn}
                  disabled={zoom >= 160}
                  className="p-1.5 hover:text-white disabled:opacity-30 transition-colors focus-visible:outline-none"
                  aria-label="Zoom In"
                  title="Zoom In"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                {zoom !== 100 && (
                  <button
                    onClick={handleResetZoom}
                    className="p-1.5 text-zinc-400 hover:text-white transition-colors border-l border-border/40"
                    aria-label="Reset Zoom"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
              </div>

              <div className="h-4 w-px bg-white/10 hidden sm:block mx-1" />

              {/* Print Button */}
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-secondary/40 border border-border text-zinc-200 hover:text-white hover:bg-secondary/70 text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                aria-label="Print Resume"
                title="Print Resume"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Print</span>
              </button>

              {/* Download Button */}
              <a
                href={pdfUrl}
                download={fileName}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary text-primary-foreground hover:opacity-90 text-xs font-mono font-medium transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                aria-label="Download Resume PDF"
                title="Download Resume PDF"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>

              {/* Fullscreen Toggle */}
              <button
                onClick={toggleFullscreen}
                className="p-1.5 rounded text-zinc-400 hover:text-white hover:bg-secondary/40 transition-colors focus-visible:outline-none"
                aria-label="Toggle Fullscreen"
                title="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1.5 rounded text-zinc-400 hover:text-white hover:bg-rose-500/20 hover:text-rose-400 transition-colors focus-visible:outline-none ml-1"
                aria-label="Close Modal"
                title="Close Modal (Esc)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* PDF Frame Container */}
          <div className="flex-1 bg-zinc-900/90 overflow-auto relative flex justify-center p-2 sm:p-4">
            <div 
              style={{ 
                width: `${zoom}%`,
                height: "100%",
                transition: "width 0.2s ease-out",
              }}
              className="max-w-full h-full shadow-2xl rounded bg-white overflow-hidden"
            >
              <iframe
                ref={iframeRef}
                src={`${pdfUrl}#toolbar=0&navpanes=0`}
                title="Gopi Sardhana Resume Preview"
                className="w-full h-full border-0"
              />
            </div>
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
}
