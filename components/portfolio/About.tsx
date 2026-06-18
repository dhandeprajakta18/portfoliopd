"use client";

import { motion } from "framer-motion";
import { Download, MapPin, Phone } from "lucide-react";
import { education, profile } from "./data";

const stats = [
  { value: "3+", label: "Projects" },
  { value: "2+", label: "Experience" },
  { value: "5+", label: "Certificates" },
];

const techStack = [
  "React",
  "Next.js",
  "Java",
  "Spring Boot",
  "MongoDB",
  "Tailwind",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1300px] overflow-hidden px-5 py-28"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-[400px] w-[400px] rounded-full bg-[#E72F2F]/10 blur-[150px]" />

      {/* Background Text */}
      <p className="portfolio-outline pointer-events-none absolute right-0 top-0 hidden text-[180px] font-black uppercase leading-none lg:block">
        About
      </p>

      <div className="grid items-center gap-20 lg:grid-cols-[1fr_1fr]">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-[#E72F2F]">
            About Me
          </p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-black uppercase leading-[0.9] md:text-7xl lg:text-8xl"
          >
            Hello, I'm
            <br />
            Prajakta
            <br />
            Dhande
          </motion.h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/65">
            {profile.summary}
          </p>

          {/* Tech Stack */}
          <div className="mt-8 flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{
                  y: -4,
                  scale: 1.05,
                }}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/80 backdrop-blur-sm"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Contact */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#E72F2F]"
            >
              <Phone size={18} className="text-[#E72F2F]" />
              <span>{profile.phone}</span>
            </a>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <MapPin size={18} className="text-[#E72F2F]" />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#E72F2F] px-8 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black"
            >
              View Projects
            </a>

            <a
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 text-sm font-bold transition hover:border-[#E72F2F] hover:text-[#E72F2F]"
            >
              <Download size={16} />
              Resume
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Stats */}
          <div className="mb-10 grid grid-cols-3 gap-4">
            {stats.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
              >
                <h3 className="text-3xl font-black text-[#E72F2F]">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs uppercase text-white/60">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Education Timeline */}
          <div className="relative border-l border-white/15 pl-8">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{
                  x: 8,
                }}
                className="group relative mb-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-[#E72F2F]/40"
              >
                <span className="absolute -left-[41px] top-8 h-4 w-4 rounded-full bg-[#E72F2F]" />

                <p className="text-sm font-black uppercase text-[#E72F2F]">
                  {item.year}
                </p>

                <h3 className="mt-3 text-3xl font-black uppercase leading-tight">
                  {item.degree}
                </h3>

                <p className="mt-3 text-sm text-white/60">
                  {item.school}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-10 overflow-hidden rounded-3xl border border-[#E72F2F]/30 bg-gradient-to-br from-[#E72F2F]/20 to-transparent p-8"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#E72F2F]/20 blur-3xl" />

            <p className="text-sm font-black uppercase text-[#E72F2F]">
              Current Focus
            </p>

            <h3 className="mt-4 text-3xl font-black uppercase leading-tight">
              Building scalable full-stack applications with modern UI and
              performance-first architecture.
            </h3>

            <p className="mt-4 text-white/70">
              React.js • Next.js • Spring Boot • MongoDB • API Integrations
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}