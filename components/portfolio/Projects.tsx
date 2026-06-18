"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "./data";

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-[1300px] px-5 py-28">
      <div className="grid gap-8 border-b border-white/12 pb-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
        <div>
          <p className="mb-5 text-sm font-black uppercase text-[#E72F2F]">
            Projects
          </p>

          <h2 className="text-5xl font-black uppercase leading-none md:text-8xl">
            Selected <br /> Work
          </h2>
        </div>

        <p className="max-w-xl text-sm leading-7 text-white/58 md:justify-self-end">
          Pharmaceutical commerce, corporate websites and responsive interfaces
          built with React, Next.js, Tailwind CSS, REST APIs and MongoDB.
        </p>
      </div>

      <div className="mt-4">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group grid gap-5 border-b border-white/12 py-10 transition md:grid-cols-[0.35fr_0.95fr_1fr_auto] md:items-center"
          >
            <span className="portfolio-outline text-7xl font-black leading-none transition group-hover:text-[#E72F2F] md:text-8xl">
              0{i + 1}
            </span>

            <div>
              <h3 className="text-4xl font-black uppercase md:text-5xl">
                {project.title}
              </h3>
              <p className="mt-3 text-xs font-black uppercase text-[#E72F2F]">
                {project.stack}
              </p>
            </div>

            <p className="text-sm leading-7 text-white/60">
              {project.text}
            </p>

            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/18 text-white transition group-hover:border-[#E72F2F] group-hover:bg-[#E72F2F]"
              aria-label={`View ${project.title}`}
            >
              <ArrowUpRight size={20} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
