"use client";

import { motion } from "framer-motion";
import { Code2, Database, MapPin, Phone, Workflow } from "lucide-react";
import { education, profile } from "./data";

const focusAreas = [
  {
    title: "Interface systems",
    text: "Responsive React and Next.js screens with reusable components, intentional type, and clean interaction states.",
    icon: Code2,
  },
  {
    title: "Connected apps",
    text: "REST API integration, CRUD workflows, dynamic content, and database-backed application flows that stay practical.",
    icon: Database,
  },
  {
    title: "Delivery rhythm",
    text: "GitHub, Jira, Postman, testing, debugging, and Agile collaboration from first build to release.",
    icon: Workflow,
  },
];

const rotations = ["-rotate-1", "rotate-[1.2deg]", "-rotate-[0.65deg]"];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-20 sm:py-28 lg:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 1, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="paper-label text-[#861c21]">A little about me</p>
            <h2 className="display-type mt-5 max-w-xl text-[clamp(3rem,6.4vw,6.25rem)] leading-[0.84] text-[#171111]">
              Practical code. A visual point of view.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#171111]/70">
              I care about the details that make interfaces feel easy to use:
              hierarchy, feedback, performance, responsive behaviour, and a
              little personality.
            </p>

            <div className="mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-3 border border-[#171111]/20 bg-[#fffdf9] p-4 text-sm font-bold text-[#171111] transition hover:-translate-y-1 hover:border-[#861c21] hover:bg-[#861c21] hover:text-[#fffdf9]"
              >
                <Phone size={18} className="text-[#861c21] transition group-hover:text-[#e7b43e]" />
                {profile.phone}
              </a>
              <div className="flex items-center gap-3 border border-[#171111]/20 bg-[#fffdf9] p-4 text-sm font-bold text-[#171111]">
                <MapPin size={18} className="shrink-0 text-[#861c21]" />
                {profile.location}
              </div>
            </div>
          </motion.div>

          <div>
            <motion.article
              initial={{ opacity: 1, y: 28, rotate: 1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="paper-card p-6 sm:p-8"
            >
              <div className="relative z-10 grid gap-7 md:grid-cols-[0.27fr_0.73fr] md:gap-10">
                <p className="paper-label h-fit text-[#861c21]">My approach</p>
                <p className="display-type text-[clamp(1.75rem,3.4vw,3.15rem)] leading-[0.97] text-[#171111]">
                  {profile.summary}
                </p>
              </div>
            </motion.article>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {focusAreas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 1, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -8, rotate: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className={`paper-card min-h-[250px] p-6 ${rotations[index]}`}
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#861c21] text-[#fffdf9]">
                        <Icon size={20} />
                      </span>
                      <p className="mt-7 text-[0.62rem] font-black uppercase tracking-[0.17em] text-[#861c21]">
                        0{index + 1} / Focus
                      </p>
                      <h3 className="display-type mt-3 text-3xl leading-[0.94] text-[#171111]">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[#171111]/68">
                        {item.text}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <motion.article
              initial={{ opacity: 1, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.24 }}
              transition={{ duration: 0.65 }}
              className="relative mt-10 overflow-hidden border border-[#171111] bg-[#e7b43e] p-6 text-[#171111] shadow-[9px_10px_0_#171111] sm:p-8"
            >
              <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="paper-label">Education</p>
                  <p className="display-type mt-4 max-w-md text-4xl leading-[0.9] sm:text-5xl">
                    Learning stays part of the practice.
                  </p>
                </div>
                <div className="grid min-w-[min(100%,23rem)] gap-4">
                  {education.map((item) => (
                    <div key={item.degree} className="border-t border-[#171111]/30 pt-4">
                      <p className="text-xs font-black uppercase tracking-[0.14em] text-[#171111]/62">
                        {item.year}
                      </p>
                      <h3 className="mt-1 text-lg font-black leading-tight">{item.degree}</h3>
                      <p className="mt-1 text-sm text-[#171111]/72">{item.school}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
