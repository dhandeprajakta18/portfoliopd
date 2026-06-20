"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "./data";

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-20 md:py-28">
      <div className="section-shell">
        <div className="grid gap-8 border-b border-white/14 pb-10 md:grid-cols-[0.82fr_1fr] md:items-end">
          <div>
            <h2 className="text-[clamp(2.8rem,8vw,7.1rem)] font-black uppercase leading-[0.88]">
              Selected live work.
            </h2>
          </div>

          <p className="max-w-xl text-base leading-8 text-white/62 md:justify-self-end">
            Pharmaceutical commerce, corporate websites and responsive
            interfaces built with React, Next.js, Tailwind CSS, REST APIs and
            MongoDB.
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              whileHover={{ y: -10 }}
              className="group soft-panel relative flex min-h-[440px] flex-col overflow-hidden p-6"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 bg-[#f04444] transition group-hover:h-2"
                aria-hidden
              />
              <div className="flex items-start justify-end gap-6">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-white/16 text-white transition group-hover:border-[#f04444] group-hover:bg-[#f04444]"
                  aria-label={`View ${project.title}`}
                >
                  <ArrowUpRight size={20} />
                </a>
              </div>

              <div className="mt-auto pt-12">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f04444]">
                  {project.category}
                </p>
                <h3 className="mt-4 text-4xl font-black uppercase leading-[0.95] md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-4 text-xs font-black uppercase tracking-[0.14em] text-white/48">
                  {project.stack}
                </p>
                <p className="mt-6 text-sm leading-7 text-white/64">
                  {project.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
