import CanvasScroll from "@/components/CanvasScroll";
import Highlights from "@/components/Highlights";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Dock from "@/components/Dock";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0c] overflow-x-hidden selection:bg-blue-500/30">
      <CanvasScroll />
      <div className="relative z-30 bg-[#0a0a0c]">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Highlights />
        <Education />
        <Contact />
        <Footer />
      </div>
      <Dock />
    </main>
  );
}
