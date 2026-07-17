import Hero from "@/components/dashboard/Hero";
import Projects from "@/components/dashboard/Projects";
import Competencies from "@/components/dashboard/Competencies";
import Timeline from "@/components/dashboard/Timeline";
import PlaygroundContact from "@/components/dashboard/PlaygroundContact";
import CommandBar from "@/components/common/CommandBar";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <main className="min-h-screen pb-20 sm:pb-24">
      <Hero />
      <Projects />
      <Competencies />
      <Timeline />
      <PlaygroundContact />
      <CommandBar />
      <Footer />
    </main>
  );
}
