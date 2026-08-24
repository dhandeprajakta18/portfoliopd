"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Braces, Database, Sparkles, Wrench } from "lucide-react";
import { stackCards } from "./data";

const cardDetails = [
  { accent: "#e7b43e", icon: Braces, rotation: "lg:-rotate-[1.2deg]" },
  { accent: "#e7c4a0", icon: Database, rotation: "lg:rotate-[0.8deg]" },
  { accent: "#c4d7c3", icon: Wrench, rotation: "lg:-rotate-[0.6deg]" },
  { accent: "#d3c2e6", icon: Sparkles, rotation: "lg:rotate-[1deg]" },
];

export default function StackCards() {
  return (
    <section
      id="skills"
      className="relative z-10 overflow-hidden bg-[#861c21] py-20 text-[#fffdf9] sm:py-28 lg:py-32"
    >
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,253,249,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,253,249,.18)_1px,transparent_1px)] [background-size:44px_44px]" aria-hidden />
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 1, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 lg:sticky lg:top-28 lg:h-fit"
          >
            <p className="paper-label text-[#e7b43e]">Toolbox / 2026</p>
            <h2 className="display-type mt-5 max-w-xl text-[clamp(3rem,6.4vw,6.3rem)] leading-[0.83]">
              Everything a thoughtful build needs.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#fffdf9]/74">
              A full-stack foundation with enough range to move from an early
              idea to a polished, reliable interface.
            </p>
            <a
              href="#experience"
              className="group mt-8 inline-flex items-center gap-2 border border-[#fffdf9]/45 px-5 py-3 text-xs font-black uppercase tracking-[0.12em] text-[#fffdf9] transition hover:-translate-y-1 hover:bg-[#fffdf9] hover:text-[#861c21]"
            >
              See the experience
              <ArrowDownRight size={17} className="transition group-hover:translate-x-1 group-hover:translate-y-1" />
            </a>
          </motion.div>

          <div className="relative z-10 space-y-6 lg:pb-[25vh]">
            {stackCards.map((item, index) => {
              const detail = cardDetails[index % cardDetails.length];
              const Icon = detail.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 1, x: index % 2 === 0 ? 44 : -44, y: 22 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  whileHover={{ y: -9, rotate: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{ duration: 0.62, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className={`stack-paper-card min-h-[305px] p-6 sm:min-h-[330px] sm:p-8 lg:sticky ${detail.rotation}`}
                  style={{
                    top: `calc(7rem + ${index * 18}px)`,
                    zIndex: index + 1,
                    "--stack-accent": detail.accent,
                  } as CSSProperties}
                >
                  <div className="relative z-10 flex min-h-[256px] flex-col justify-between sm:min-h-[274px]">
                    <div className="flex items-start justify-between gap-5">
                      <span
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#171111]/18 bg-[#f5efe6] text-[#861c21]"
                        style={{ color: "#861c21" }}
                      >
                        <Icon size={23} />
                      </span>
                      <span className="display-type text-4xl leading-none text-[#171111]/17">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="max-w-2xl">
                      <p className="paper-label text-[#861c21]">Skill set</p>
                      <h3 className="display-type mt-3 text-[clamp(2.05rem,4.3vw,4.5rem)] leading-[0.88] text-[#171111]">
                        {item.title}
                      </h3>
                      <p className="mt-5 max-w-2xl text-sm leading-7 text-[#171111]/70 sm:text-base sm:leading-8">
                        {item.text}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#171111]/18 bg-[#f5efe6] px-3 py-2 text-[0.64rem] font-black uppercase tracking-[0.1em] text-[#171111]/76"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
