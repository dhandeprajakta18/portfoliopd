import FloatingNav from "@/components/portfolio/FloatingNav";
import Hero from "@/components/portfolio/Hero";
import Marquee from "@/components/portfolio/Marquee";
import About from "@/components/portfolio/About";
import StackCards from "@/components/portfolio/StackCards";
import Resume from "@/components/portfolio/Resume";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#171717] text-[#FAFAFA]">
      <FloatingNav />
      <Hero />
      <Marquee />
      <About />
      <StackCards />
      <Resume />
      <Projects />
      <Contact />
    </main>
  );
}
