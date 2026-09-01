"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, Home, Layers3, Mail, UserRound } from "lucide-react";

const navItems = [
  { icon: Home, href: "#home", label: "Home" },
  { icon: UserRound, href: "#about", label: "About" },
  { icon: Layers3, href: "#skills", label: "Skills" },
  { icon: BriefcaseBusiness, href: "#projects", label: "Work" },
  { icon: Mail, href: "#contact", label: "Contact" },
];

export default function FloatingNav() {
  const [activeSection, setActiveSection] = useState("home");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const sections = navItems
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -58%", threshold: [0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={shouldReduceMotion ? false : { y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Primary navigation"
      className="compact-nav fixed left-1/2 top-3 z-50 flex w-[calc(100%_-_20px)] max-w-[1080px] -translate-x-1/2 items-center justify-between border border-[#5b0e0c]/18 bg-[#fbfaf7]/92 p-1.5 text-[#5b0e0c] shadow-[0_14px_36px_rgba(72,18,26,0.14)] backdrop-blur-xl sm:top-4 sm:px-2 md:top-5"
    >
      <a
        href="#home"
        aria-label="Back to home"
        onClick={() => setActiveSection("home")}
        className="display-type inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#5b0e0c] text-base leading-none text-[#fbfaf7] transition-colors duration-200 hover:bg-[#861b17] sm:h-10 sm:w-10"
      >
        P.
      </a>

      <div className="mobile-nav-items ml-2 flex min-w-0 flex-1 items-center justify-between sm:ml-3 sm:justify-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.href.slice(1);

          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
              onClick={() => setActiveSection(item.href.slice(1))}
              className={`relative z-0 inline-flex h-9 w-9 shrink-0 isolate items-center justify-center gap-2 px-0 text-[0.62rem] font-black uppercase tracking-[0.13em] transition-colors duration-200 sm:h-10 sm:w-auto sm:min-w-9 sm:px-3 md:px-4 ${
                isActive
                  ? "text-[#fbfaf7]"
                  : "text-[#5b0e0c]/62 hover:text-[#5b0e0c]"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="active-navigation-item"
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-[#861b17]"
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              ) : null}
              <Icon size={17} className="sm:hidden" aria-hidden />
              <span className="hidden sm:inline">{item.label}</span>
            </a>
          );
        })}
      </div>

      <a
        href="#contact"
        onClick={() => setActiveSection("contact")}
        className="ml-2 hidden h-10 items-center bg-[#5b0e0c] px-4 text-[0.62rem] font-black uppercase tracking-[0.14em] text-[#fbfaf7] transition-colors duration-200 hover:bg-[#861b17] md:inline-flex"
      >
        Let&apos;s talk
      </a>
    </motion.nav>
  );
}
