"use client";

import { motion } from "framer-motion";
import { Code2, Database, MapPin, Phone, Workflow } from "lucide-react";
import { education, profile } from "./data";

const focusAreas = [
  {
    title: "Interface Systems",
    text: "Responsive React and Next.js screens with reusable components, Tailwind CSS and clean interaction states.",
    icon: Code2,
  },
  {
    title: "API Connected Apps",
    text: "REST API integration, CRUD workflows, dynamic content and MongoDB or MySQL backed application flows.",
    icon: Database,
  },
  {
    title: "Delivery Workflow",
    text: "GitHub, Jira, Postman, testing, debugging and Agile collaboration from implementation to deployment.",
    icon: Workflow,
  },
];

export default function About() {
  return (
    <section id="about" className="relative z-10 py-20 md:py-28">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:sticky lg:top-28"
          >
            <h2 className="text-[clamp(2.8rem,8vw,7.3rem)] font-black uppercase leading-[0.88]">
              I build sharp web products with practical code.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/66">
              {profile.summary}
            </p>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="soft-panel flex items-center gap-3 p-4 text-sm font-bold text-white/76 transition hover:border-[#f04444]/70 hover:text-white"
              >
                <Phone size={18} className="text-[#f04444]" />
                {profile.phone}
              </a>
              <div className="soft-panel flex items-center gap-3 p-4 text-sm font-bold text-white/76">
                <MapPin size={18} className="text-[#f04444]" />
                {profile.location}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-5">
            <div className="grid gap-5 md:grid-cols-3">
              {focusAreas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.07 }}
                    whileHover={{ y: -8 }}
                    className="soft-panel min-h-[250px] p-6"
                  >
                    <Icon size={28} className="text-[#f04444]" />
                    <h3 className="mt-8 text-2xl font-black uppercase leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-white/62">
                      {item.text}
                    </p>
                  </motion.article>
                );
              })}
            </div>

            <div className="relative overflow-hidden bg-[#f7f3ec] p-6 text-[#111318] md:p-8">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#f04444]">
                Education
              </p>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {education.map((item) => (
                  <div
                    key={item.degree}
                    className="border-l-2 border-[#f04444] pl-5"
                  >
                    <p className="text-sm font-black text-[#f04444]">
                      {item.year}
                    </p>
                    <h3 className="mt-2 text-2xl font-black uppercase leading-tight">
                      {item.degree}
                    </h3>
                    <p className="mt-2 text-sm text-[#111318]/62">
                      {item.school}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
