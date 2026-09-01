"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Braces, Database, Sparkles, Wrench } from "lucide-react";
import { stackCards } from "./data";

const cardDetails = [
  { accent: "#861b17", icon: Braces },
  { accent: "#151311", icon: Database },
  { accent: "#a13a36", icon: Wrench },
  { accent: "#6b615b", icon: Sparkles },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function StackCards() {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion ? false : { opacity: 0, y: 24 };

  return (
    <section id="skills" className="relative z-10 py-16 sm:py-24 lg:py-28">
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.74fr_1.26fr] lg:gap-12">
          <motion.div
            initial={reveal}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, ease }}
            className="film-section-heading h-fit p-6 sm:p-8 lg:sticky lg:top-28 lg:p-10"
          >
            <p className="paper-label text-[#861b17]">Toolbox / 2026</p>
            <h2 className="display-type mt-5 max-w-xl text-[clamp(2.9rem,5.4vw,5.7rem)] leading-[0.83] text-[#151311]">
              Everything a thoughtful build needs.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#151311]/70">
              A full-stack foundation with enough range to move from an early
              idea to a polished, reliable interface.
            </p>
            <a
              href="#experience"
              className="group mt-8 inline-flex items-center gap-2 bg-[#861b17] px-5 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-[#fbfaf7] transition-colors duration-300 hover:bg-[#151311]"
            >
              See the experience
              <ArrowDownRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
              />
            </a>
          </motion.div>

          <div className="relative space-y-5 pb-0 md:pb-[22vh]">
            {stackCards.map((item, index) => {
              const detail = cardDetails[index % cardDetails.length];
              const Icon = detail.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.58, delay: index * 0.06, ease }}
                  className={`stack-paper-card min-h-[300px] p-6 sm:min-h-[320px] sm:p-8 md:sticky md:w-[88%] ${
                    index % 2 === 1 ? "md:ml-auto" : ""
                  }`}
                  style={{
                    top: `calc(5.75rem + ${index * 1.15}rem)`,
                    zIndex: index + 3,
                    "--stack-accent": detail.accent,
                  } as CSSProperties}
                >
                  <div className="relative z-10 flex min-h-[250px] flex-col justify-between sm:min-h-[268px]">
                    <div className="flex items-start justify-between gap-5">
                      <span className="inline-flex h-11 w-11 items-center justify-center border border-[#151311]/22 text-[#861b17]">
                        <Icon size={21} />
                      </span>
                      <span className="display-type text-4xl leading-none text-[#151311]/16">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="max-w-2xl">
                      <p className="paper-label text-[#861b17]">Skill set</p>
                      <h3 className="display-type mt-3 text-[clamp(2rem,4.1vw,4.3rem)] leading-[0.88] text-[#151311]">
                        {item.title}
                      </h3>
                      <p className="mt-5 max-w-2xl text-sm leading-7 text-[#151311]/70 sm:text-base sm:leading-8">
                        {item.text}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#151311]/20 bg-[#efede8] px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-[#151311]/76"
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
