"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "./data";

const projectThemes = [
  { preview: "#861b17", accent: "#efede8", label: "01 / Retail" },
  { preview: "#151311", accent: "#a13a36", label: "02 / Services" },
  { preview: "#6b1513", accent: "#d4d0ca", label: "03 / Wellness" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion ? false : { opacity: 0, y: 22 };

  return (
    <section id="projects" className="relative z-10 py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <motion.div
          initial={reveal}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.66, ease }}
          className="film-panel grid grid-cols-1 gap-7 p-6 sm:p-8 lg:grid-cols-[0.88fr_0.92fr] lg:items-end lg:p-10"
        >
          <div>
            <p className="paper-label text-[#861b17]">A few things I&apos;ve made</p>
            <h2 className="display-type mt-5 max-w-3xl text-[clamp(2.95rem,5.8vw,6.1rem)] leading-[0.82] text-[#151311]">
              Selected work, built for real people.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-[#151311]/68 lg:justify-self-end">
            Product-focused websites and interfaces where visual clarity,
            responsive implementation, and maintainable front-end systems work
            together.
          </p>
        </motion.div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => {
            const theme = projectThemes[index % projectThemes.length];

            return (
              <motion.article
                key={project.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.58, delay: index * 0.07, ease }}
                className="paper-card group flex min-h-[500px] flex-col p-4 sm:p-5"
              >
                <div
                  className="project-preview"
                  style={
                    {
                      "--preview": theme.preview,
                      "--preview-accent": theme.accent,
                    } as CSSProperties
                  }
                >
                  <div className="project-browser">
                    <div className="project-browser-bar" aria-hidden>
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="project-browser-lines" aria-hidden />
                  </div>
                  <p className="absolute bottom-4 left-7 z-10 text-[0.6rem] font-black uppercase tracking-[0.16em] text-[#fbfaf7]">
                    {theme.label}
                  </p>
                  <span className="display-type absolute right-4 top-3 text-4xl leading-none text-[#fbfaf7]/70">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative z-10 flex flex-1 flex-col px-1 pb-1 pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-[0.6rem] font-black uppercase tracking-[0.15em] text-[#861b17]">
                      {project.category}
                    </p>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live website`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#151311]/22 text-[#151311] transition-colors duration-300 group-hover:border-[#861b17] group-hover:bg-[#861b17] group-hover:text-[#fbfaf7]"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                  <h3 className="display-type mt-4 text-4xl leading-[0.88] text-[#151311] sm:text-[2.7rem]">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-[0.6rem] font-bold uppercase tracking-[0.13em] text-[#151311]/58">
                    {project.stack}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-[#151311]/70">{project.text}</p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-black uppercase tracking-[0.12em] text-[#861b17] transition-[gap,color] duration-300 hover:gap-3 hover:text-[#151311]"
                  >
                    Visit live project <ExternalLink size={15} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
