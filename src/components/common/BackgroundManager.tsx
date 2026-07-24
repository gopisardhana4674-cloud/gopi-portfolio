"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

interface ColorPalette {
  blob1: string;
  blob2: string;
  blob3: string;
  gridOpacity: number;
}

const sectionColors: Record<string, ColorPalette> = {
  hero: {
    blob1: "rgba(56, 189, 248, 0.06)",   // Sky Blue
    blob2: "rgba(37, 99, 235, 0.05)",    // Royal Blue
    blob3: "rgba(6, 182, 212, 0.03)",    // Cyan
    gridOpacity: 0.12,
  },
  about: {
    blob1: "rgba(99, 102, 241, 0.06)",   // Indigo
    blob2: "rgba(56, 189, 248, 0.05)",   // Sky Blue
    blob3: "rgba(168, 85, 247, 0.03)",  // Purple
    gridOpacity: 0.12,
  },
  projects: {
    blob1: "rgba(168, 85, 247, 0.06)",   // Purple
    blob2: "rgba(99, 102, 241, 0.05)",    // Indigo
    blob3: "rgba(217, 70, 239, 0.03)",   // Fuchsia
    gridOpacity: 0.1,
  },
  competencies: {
    blob1: "rgba(37, 99, 235, 0.05)",    // Royal Blue
    blob2: "rgba(56, 189, 248, 0.04)",   // Sky Blue
    blob3: "rgba(6, 182, 212, 0.02)",    // Cyan
    gridOpacity: 0.22,                     // Strong technical grid
  },
  resume: {
    blob1: "rgba(6, 182, 212, 0.06)",    // Cyan
    blob2: "rgba(20, 184, 166, 0.05)",   // Teal
    blob3: "rgba(16, 185, 129, 0.02)",   // Emerald
    gridOpacity: 0.1,
  },
  contact: {
    blob1: "rgba(0, 0, 0, 0)",            // Dark minimal atmosphere
    blob2: "rgba(0, 0, 0, 0)",
    blob3: "rgba(0, 0, 0, 0)",
    gridOpacity: 0.05,
  },
};

export default function BackgroundManager() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [supportsHover, setSupportsHover] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Mouse Glow tracking motion values (Declared unconditionally at the top level)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Motion template strings (Declared unconditionally at the top level)
  const cursorTransform = useMotionTemplate`translate3d(${mouseX}px, ${mouseY}px, 0)`;
  const cursorBackground = useMotionTemplate`radial-gradient(circle, var(--color-primary) 0%, transparent 75%)`;

  useEffect(() => {
    // Audit hover support and reduced motion preferences
    const hoverQuery = window.matchMedia("(any-hover: hover)");
    setSupportsHover(hoverQuery.matches);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);

    const handlePointerMove = (e: PointerEvent) => {
      if (motionQuery.matches) return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    if (hoverQuery.matches) {
      window.addEventListener("pointermove", handlePointerMove);
    }

    // Scroll viewport tracking using IntersectionObserver
    const sections = ["hero", "about", "projects", "competencies", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-45% 0px -45% 0px", // Trigger active section when it occupies center of screen
          threshold: 0,
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, [mouseX, mouseY]);

  const activePalette = sectionColors[activeSection] || sectionColors.hero;

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-background select-none">
      
      {/* LAYER 1: Dark Canvas (Managed via HSL variables in globals.css: #050816) */}

      {/* LAYER 2: Aurora Mesh Gradients (Slow drifting animated blobs) */}
      {!reducedMotion && (
        <div className="absolute inset-0 overflow-hidden opacity-60 dark:opacity-80 transition-all duration-1000">
          {/* Blob 1 */}
          <motion.div
            animate={{ backgroundColor: activePalette.blob1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute top-[10%] left-[10%] w-[450px] h-[450px] rounded-full blur-[110px] animate-blob-1"
          />
          {/* Blob 2 */}
          <motion.div
            animate={{ backgroundColor: activePalette.blob2 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute top-[40%] right-[10%] w-[500px] h-[500px] rounded-full blur-[130px] animate-blob-2"
          />
          {/* Blob 3 */}
          <motion.div
            animate={{ backgroundColor: activePalette.blob3 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute bottom-[15%] left-[25%] w-[400px] h-[400px] rounded-full blur-[100px] animate-blob-3"
          />
        </div>
      )}

      {/* LAYER 3: Technical Grid Overlay */}
      <motion.div
        animate={{ opacity: activePalette.gridOpacity }}
        transition={{ duration: 1.0, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_80%,transparent_100%)]" />
      </motion.div>

      {/* LAYER 4: Interactive Cursor Glow Overlay */}
      {supportsHover && !reducedMotion && (
        <motion.div
          className="absolute w-[450px] h-[450px] rounded-full blur-[95px] opacity-30 dark:opacity-15 pointer-events-none"
          style={{
            background: cursorBackground,
            transform: cursorTransform,
            left: 0,
            top: 0,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      )}

      {/* LAYER 5: Repeating base64 SVG noise film grain texture */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[size:180px_180px]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
