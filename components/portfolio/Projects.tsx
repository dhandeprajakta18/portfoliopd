"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "./data";

const projectThemes = [
  { preview: "#7d2b3d", accent: "#e7b43e", label: "01 / Retail" },
  { preview: "#253d4b", accent: "#e7c4a0", label: "02 / Services" },
  { preview: "#596c4c", accent: "#eadde3", label: "03 / Wellness" },
];

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28 lg:py-32">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 1, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-7 border-b border-[#171111]/20 pb-9 lg:grid-cols-[0.88fr_0.92fr] lg:items-end"
        >
          <div>
            <p className="paper-label text-[#861c21]">A few things I&apos;ve made</p>
            <h2 className="display-type mt-5 max-w-3xl text-[clamp(3rem,6.8vw,6.7rem)] leading-[0.82] text-[#171111]">
              Selected work, built for real people.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-8 text-[#171111]/68 lg:justify-self-end">
            Product-focused websites and interfaces where visual clarity,
            responsive implementation, and maintainable front-end systems work
            together.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {projects.map((project, index) => {
            const theme = projectThemes[index % projectThemes.length];

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 1, y: 38, rotate: index === 1 ? 1 : -0.8 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.66, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="paper-card group flex min-h-[520px] flex-col p-4 sm:p-5"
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
                  <p className="absolute bottom-4 left-4 z-10 text-[0.62rem] font-black uppercase tracking-[0.16em] text-[#fffdf9]">
                    {theme.label}
                  </p>
                </div>

                <div className="relative z-10 flex flex-1 flex-col px-1 pb-1 pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-[0.63rem] font-black uppercase tracking-[0.15em] text-[#861c21]">
                      {project.category}
                    </p>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} live website`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#171111]/20 text-[#171111] transition group-hover:-translate-y-1 group-hover:bg-[#861c21] group-hover:text-[#fffdf9]"
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>
                  <h3 className="display-type mt-4 text-4xl leading-[0.88] text-[#171111] sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-[0.62rem] font-black uppercase tracking-[0.13em] text-[#171111]/56">
                    {project.stack}
                  </p>
                  <p className="mt-5 text-sm leading-7 text-[#171111]/70">{project.text}</p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-black uppercase tracking-[0.12em] text-[#861c21] transition hover:gap-3 hover:text-[#171111]"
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
