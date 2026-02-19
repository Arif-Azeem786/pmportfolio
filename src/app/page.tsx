import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { ProjectNexus } from "@/components/ProjectNexus";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { FutureVision } from "@/components/FutureVision";
import { Insights } from "@/components/Insights";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Work />
      <ProjectNexus />
      <Skills />
      <Timeline />
      <FutureVision />
      <Insights />
      <Contact />
    </main>
  );
}
