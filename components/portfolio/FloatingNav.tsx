"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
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
      initial={{ y: -44, opacity: 1 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Primary navigation"
      className="fixed left-1/2 top-3 z-50 flex w-[calc(100%-24px)] max-w-[940px] -translate-x-1/2 items-center justify-between border border-[#fffdf9]/22 bg-[#171111]/95 px-2 py-2 text-[#fffdf9] shadow-[7px_8px_0_rgba(134,28,33,0.92)] backdrop-blur md:top-5 md:px-3"
    >
      <a
        href="#home"
        aria-label="Back to home"
        className="display-type inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e7b43e] text-lg leading-none text-[#171111] transition hover:rotate-6 md:h-11 md:w-11"
      >
        P.
      </a>

      <div className="ml-1 flex min-w-0 items-center justify-end gap-0.5 sm:ml-4 sm:flex-1 sm:justify-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.href.slice(1);

          return (
            <a
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`group inline-flex h-10 min-w-10 items-center justify-center gap-2 px-2 text-[0.66rem] font-bold uppercase tracking-[0.1em] transition sm:px-3 ${
                isActive
                  ? "bg-[#861c21] text-[#fffdf9]"
                  : "text-[#fffdf9]/68 hover:bg-[#fffdf9] hover:text-[#171111]"
              }`}
            >
              <Icon size={17} className="sm:hidden" aria-hidden />
              <span className="hidden sm:inline">{item.label}</span>
            </a>
          );
        })}
      </div>

      <a
        href="#contact"
        className="ml-1 hidden bg-[#fffdf9] px-3 py-3 text-[0.62rem] font-black uppercase tracking-[0.12em] text-[#171111] transition hover:bg-[#e7b43e] md:inline-flex"
      >
        Let&apos;s talk
      </a>
    </motion.nav>
  );
}
