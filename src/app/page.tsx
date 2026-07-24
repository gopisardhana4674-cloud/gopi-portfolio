"use client";

import dynamic from "next/dynamic";
import BackgroundManager from "@/components/common/BackgroundManager";
import Hero from "@/components/dashboard/Hero";
import CommandBar from "@/components/common/CommandBar";
import Footer from "@/components/common/Footer";

// Lazy load down-fold sections to maximize initial Lighthouse performance scores
const AboutSection = dynamic(() => import("@/components/dashboard/AboutSection"));
const Projects = dynamic(() => import("@/components/dashboard/Projects"));
const Competencies = dynamic(() => import("@/components/dashboard/Competencies"));
const PlaygroundContact = dynamic(() => import("@/components/dashboard/PlaygroundContact"));

export default function Home() {
  return (
    <main className="min-h-screen pb-20 sm:pb-24">
      <BackgroundManager />
      <Hero />
      <AboutSection />
      <Projects />
      <Competencies />
      <PlaygroundContact />
      <CommandBar />
      <Footer />
    </main>
  );
}
