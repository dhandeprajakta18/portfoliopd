"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Database, MapPin, Phone, Workflow } from "lucide-react";
import { education, profile } from "./data";

const focusAreas = [
  {
    title: "Interface systems",
    text: "Responsive React and Next.js screens with reusable components, intentional type, and clear interaction states.",
    icon: Code2,
  },
  {
    title: "Connected apps",
    text: "REST API integration, CRUD workflows, dynamic content, and database-backed product flows that remain practical.",
    icon: Database,
  },
  {
    title: "Delivery rhythm",
    text: "GitHub, Jira, Postman, testing, debugging, and Agile collaboration from first build through release.",
    icon: Workflow,
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion ? false : { opacity: 0, y: 20 };

  return (
    <section id="about" className="relative z-10 py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          <motion.div
            initial={reveal}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease }}
            className="film-panel h-fit p-6 sm:p-8 lg:sticky lg:top-28 lg:p-10"
          >
            <p className="paper-label text-[#861b17]">A little about me</p>
            <h2 className="display-type mt-5 max-w-xl text-[clamp(2.85rem,5.4vw,5.6rem)] leading-[0.84] text-[#151311]">
              Practical code.
              <span className="block text-[#861b17]">A visual point of view.</span>
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#151311]/70">
              I care about the details that make interfaces feel effortless:
              hierarchy, feedback, performance, responsive behaviour, and a
              considered sense of personality.
            </p>

            <div className="mt-9 grid gap-3">
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-3 border border-[#151311]/22 px-4 py-3.5 text-sm font-semibold text-[#151311] transition-colors duration-300 hover:border-[#861b17] hover:bg-[#861b17] hover:text-[#fbfaf7]"
              >
                <Phone
                  size={17}
                  className="text-[#861b17] transition-colors group-hover:text-[#fbfaf7]"
                />
                {profile.phone}
              </a>
              <div className="flex items-center gap-3 border border-[#151311]/16 bg-[#efede8] px-4 py-3.5 text-sm font-semibold text-[#151311]">
                <MapPin size={17} className="shrink-0 text-[#861b17]" />
                {profile.location}
              </div>
            </div>
          </motion.div>

          <div className="space-y-6 sm:space-y-7">
            <motion.article
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease }}
              className="film-panel p-6 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-7 md:grid-cols-[0.25fr_0.75fr] md:gap-10">
                <p className="paper-label h-fit text-[#861b17]">My approach</p>
                <p className="display-type max-w-2xl text-[clamp(1.7rem,3.2vw,3.05rem)] leading-[0.98] text-[#151311]">
                  I turn ambitious ideas into intuitive, high-performing web
                  experiences with a considered visual point of view.
                </p>
              </div>
            </motion.article>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {focusAreas.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    initial={reveal}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.06, ease }}
                    className="paper-card min-h-[240px] p-6"
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <span className="inline-flex h-10 w-10 items-center justify-center border border-[#861b17] text-[#861b17]">
                        <Icon size={19} />
                      </span>
                      <p className="mt-7 text-[0.6rem] font-black uppercase tracking-[0.16em] text-[#861b17]">
                        0{index + 1} / Focus
                      </p>
                      <h3 className="display-type mt-3 text-3xl leading-[0.94] text-[#151311]">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-[#151311]/68">
                        {item.text}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <motion.article
              initial={reveal}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease }}
              className="relative overflow-hidden border border-[#151311] bg-[#861b17] p-6 text-[#fbfaf7] shadow-[0_18px_42px_rgba(21,19,17,0.16)] sm:p-8"
            >
              <div className="absolute inset-y-0 right-4 w-1.5 bg-[repeating-linear-gradient(to_bottom,#fbfaf7_0_0.55rem,transparent_0.55rem_1.15rem)] opacity-70" aria-hidden />
              <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="paper-label text-[#fbfaf7]/80">Education</p>
                  <p className="display-type mt-4 max-w-md text-4xl leading-[0.9] sm:text-5xl">
                    Learning stays part of the practice.
                  </p>
                </div>
                <div className="grid w-full min-w-0 gap-4">
                  {education.map((item) => (
                    <div key={item.degree} className="border-t border-[#fbfaf7]/30 pt-4">
                      <p className="text-xs font-black uppercase tracking-[0.14em] text-[#fbfaf7]/62">
                        {item.year}
                      </p>
                      <h3 className="mt-1 text-lg font-bold leading-tight">{item.degree}</h3>
                      <p className="mt-1 text-sm text-[#fbfaf7]/72">{item.school}</p>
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
