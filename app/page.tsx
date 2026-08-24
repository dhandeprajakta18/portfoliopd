import FloatingNav from "@/components/portfolio/FloatingNav";
import Hero from "@/components/portfolio/Hero";
import Marquee from "@/components/portfolio/Marquee";
import About from "@/components/portfolio/About";
import StackCards from "@/components/portfolio/StackCards";
import Resume from "@/components/portfolio/Resume";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import MotionProvider from "@/components/portfolio/MotionProvider";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#f5efe6] text-[#171111]">
      <div className="site-ambient" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <MotionProvider>
        <FloatingNav />
        <Hero />
        <Marquee />
        <About />
        <StackCards />
        <Resume />
        <Projects />
        <Contact />
      </MotionProvider>
    </main>
  );
}
