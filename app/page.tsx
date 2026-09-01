import FloatingNav from "@/components/portfolio/FloatingNav";
import Hero from "@/components/portfolio/Hero";
import Marquee from "@/components/portfolio/Marquee";
import About from "@/components/portfolio/About";
import StackCards from "@/components/portfolio/StackCards";
import Resume from "@/components/portfolio/Resume";
import Projects from "@/components/portfolio/Projects";
import Contact from "@/components/portfolio/Contact";
import MotionProvider from "@/components/portfolio/MotionProvider";
import FilmStrip from "@/components/portfolio/FilmStrip";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#efede8] text-[#151311]">
      <div className="site-ambient" aria-hidden />
      <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden>
        <FilmStrip />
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
